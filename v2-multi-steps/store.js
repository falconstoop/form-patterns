//
//

const store = {
  state: { formType: "login" },
  listeners: [],
  subscribe(listener) {
    store.listeners.push(listener);
  },
  setState(newType) {
    store.state.formType = newType;
    store.listeners.forEach((fn) => fn());
  },
};

export default store;
