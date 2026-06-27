//
// Shared State Object — Mini-Redux Pattern
// One object. One truth. One cycle.
//
// state:     the single source of truth
// listeners: functions waiting to be called on state change
// subscribe: registers a listener
// setState:  updates state + notifies all listeners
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
