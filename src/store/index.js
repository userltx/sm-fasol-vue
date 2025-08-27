import { createStore } from 'vuex'
import { projectAuth, projectFirestore} from '@/firebase/config'
import { addDoc, collection, doc, setDoc, deleteDoc, onSnapshot,} from 'firebase/firestore'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth'

const store = createStore({
  state: {
    user: null,
    sells: null,
    categories: null,
    authIsReady: false,
    isSearching: false,
    isBasket: false,
    cart: [],
    cartFirebase: [],
    order: [],
    orders: null,
    role: null,
    users: null,
    number: null,
    address: null
  },
  mutations: {
    setUser(state, payload) {
      state.user = payload
    },
    setSells(state, payload) {
      state.sells = payload
    },
    setAuthIsReady(state, payload) {
      state.authIsReady = payload
    },
    setCategories(state, payload) {
      state.categories = payload
    },
    setIsSearching(state, payload) {
      state.isSearching = payload
    },
    setIsBasket(state, payload) {
      state.isBasket = payload
    },
    setCart(state, payload) {
      state.cart = payload
    },
    setCartFirebase(state, payload) {
      state.cartFirebase = payload
    },
    setOrder(state, payload) {
      state.order = payload
    },
    setOrders(state, payload) {
      state.orders = payload
    },
    setUsers(state, payload) {
      state.users = payload
    },
    setRole(state, payload) {
      state.role = payload
    },
    setNumber(state, payload) {
      state.number = payload
    },
    setAddress(state, payload) {
      state.address = payload
    }
  },
  actions: {
    getRole({commit, state}) {
      if (state.user) {
        const role = state.users.filter(user => user.uid === state.user.uid);
        commit('setRole', role[0].role)
        if (role[0].number) {
          commit('setNumber', role[0].number)
        }
        if (role[0].street) {
          commit('setAddress', {
            street: role[0].street,
            home: role[0].home,
            letter: role[0].letter,
            flat: role[0].flat
          })
        }
      }  
    },
    async signup({commit, dispatch, state}, {email, password, displayName, role}) {
      const res = await createUserWithEmailAndPassword(projectAuth, email, password)
      if (res) {
        commit('setUser', res.user)
        await dispatch('addDb', {
          coll: 'users',
          doc: {
            uid: res.user.uid,
            role: role
          }
        })
        await updateProfile(res.user, {
          displayName: displayName
        })
        if (state.user && state.cart) {
          await dispatch('addDb', {
            coll: 'cart',
            doc: {
              uid: state.user.uid,
              data: state.cart
            }
          })
        }
        else if(state.user && !state.cart) {
          if (state.cartFirebase.length) {
            const cartForAdd = state.cartFirebase.filter(item => {
              return item.uid == res.user.uid
            })
            window.localStorage.setItem('cart', JSON.stringify(cartForAdd[0].data))
            commit('setCart', cartForAdd[0].data)
          }
        }
      }
      else {
        throw new Error('Регистрация невозможна!')
      }
    },
    async loginFunc({commit, dispatch, state}, {email, password}) {
      const res = await signInWithEmailAndPassword(projectAuth, email, password);
      if (res) {
        commit('setUser', res.user);
        dispatch('getCollection', {
          coll: 'cart',
          set: 'setCartFirebase'
        })
        if (state.user && state.cart) {
          if (state.cartFirebase.length) {
            
            const cartForDelete = state.cartFirebase.filter(item => {
              return item.uid == res.user.uid
            })
            
            if (cartForDelete) {
              await dispatch('deleteDb', {
                coll: 'cart',
                data: cartForDelete[0].id
              })
            }
          }
          await dispatch('addDb', {
            coll: 'cart',
            doc: {
              uid: state.user.uid,
              data: state.cart
            }
          })
        }
        else if(state.user && !state.cart) {
          if (state.cartFirebase.length) {
            const cartForAdd = state.cartFirebase.filter(item => {
              return item.uid == res.user.uid
            })
            window.localStorage.setItem('cart', JSON.stringify(cartForAdd[0].data))
            commit('setCart', cartForAdd[0].data)
          }
        }
      }
      else {
        throw new Error('Авторизация невозможна!')
      }
    },
    async logout({commit}) {
      await signOut(projectAuth);
      commit('setUser', null)     
    },
    getCollection({commit}, {coll, set}) {
      const dbRef = collection(projectFirestore, coll)
      onSnapshot(dbRef, (snapshot) => {
        commit(set, snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
      });
    },
    getBasket({commit, dispatch, state}) {
      const storedItems = JSON.parse(window.localStorage.getItem('cart'))
      commit('setCart', storedItems)
    },
    async deleteDb({}, {coll, data}) {
      await deleteDoc(doc(projectFirestore, coll, data))
    },
    async addDb({}, {coll, doc}) {
      const dbRef = collection(projectFirestore, coll)
      await addDoc(dbRef, doc)
    },
    async updateDb({}, {coll, id, data}) {
      const dbRef = doc(projectFirestore, coll, id)
      await setDoc(dbRef, data, { merge: true });
    },
    async addToCart({ state, dispatch }, { item, num }) {
      if (state.cart !== null) {
        const existingItem = state.cart.find(i => i.id === item.id);
        if (existingItem) {
          if (!existingItem.amount) {
            existingItem.amount = 1;
          }
          existingItem.amount = existingItem.amount + num;
          if (existingItem.amount == 0) {
            state.cart = state.cart.filter(itemCart => {
              return itemCart.amount > 0 || itemCart.title != item.title 
            })
          }
        } else {
          state.cart.push(item);
        }
      }
      else {
        state.cart = []
        state.cart.push({ ...item, amount: 1 })
      }
      window.localStorage.setItem('cart', JSON.stringify(state.cart))
      if (store.state.user) {
        if (!state.cartFirebase[0]) {
          dispatch('getCollection', {
            coll: 'cart',
            set: 'setCartFirebase'
          })
        }
        const cartForDelete = state.cartFirebase.filter(item => {
          return item.uid == state.user.uid
        })
        if (cartForDelete.length) {
          await dispatch('deleteDb', {
            coll: 'cart',
            data: cartForDelete[0].id
          })
        }
        await dispatch('addDb', {
          coll: 'cart',
          doc: {
            uid: state.user.uid,
            data: state.cart
          }
        })
      }
      
    },
    toOrder({commit}, {price, deliveryMethod, weight, items, router}) {
      router.push({name: "makeOrder"})
      
      commit('setOrder', {
      price: price,
      deliveryMethod: deliveryMethod,
      weight: weight,
      items: items
    });
    }
  },
  modules: {
  }
})
const unsub = onAuthStateChanged(projectAuth, (user)=> {
  store.commit('setAuthIsReady', true)
  store.commit('setUser', user)
  unsub()
})
export default store
