const { createSlice, nanoid } = require("@reduxjs/toolkit");

const initialState = {
  isModalOpen: false,
  isSigninModal: false,
  isSignupModal: false,
  isLoggedIn: false,
}

const Slice = createSlice({
  name: 'Modal',
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.isModalOpen = true;
    },
    closeModal: (state, action) => {
      state.isModalOpen = false;
    },
    toggleModal: (state, action) => {
      if (action.payload === 'SIGN_IN') {
        state.isSigninModal = !state.isSigninModal;
      } else if (action.payload === 'SIGN_UP') {
        state.isSignupModal = !state.isSignupModal;
      }
    },
    setLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    }
  }
});

export const { openModal, closeModal, toggleModal, setLoggedIn } = Slice.actions;
export default Slice.reducer;