import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { lookUpUserProfile } from "./profileThunk";

export interface InitialStateType {
    isLoading: boolean;
    memberProfile: Profile.MemberProfileProps | null;
    currentCategory: Profile.currentCategoryType;
    extraPostPage: number;
    modal: Profile.modalType;
}

const initialState: InitialStateType = {
    isLoading: false,
    memberProfile: null,
    currentCategory: "uploaded",
    extraPostPage: 0,
    modal: null,
};

const profileSlice = createSlice({
    name: "profile",
    initialState,
    reducers: {
        selectModal: (state, action: PayloadAction<Profile.modalType>) => {
            state.modal = action.payload;
        },
        increaseExtraPostPage: (state) => {
            state.extraPostPage++;
        },
        resetExtraPostPage: (state) => {
            state.extraPostPage = 0;
        },
    },
    extraReducers: (build) => {
        build
            .addCase(lookUpUserProfile.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(lookUpUserProfile.fulfilled, (state, action) => {
                state.memberProfile = action.payload;
                state.isLoading = false;
            })
            .addCase(lookUpUserProfile.rejected, (state) => {
                state.isLoading = false;
            })
    }
});

export const {
    selectModal,
    increaseExtraPostPage,
    resetExtraPostPage
} = profileSlice.actions;

export const profileReducer = profileSlice.reducer;
