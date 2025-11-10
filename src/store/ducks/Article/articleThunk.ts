import { createAsyncThunk } from "@reduxjs/toolkit";
import { authInfoActions } from "../auth/AuthInfoSlice";
import { authorizedCustomAxios } from "../../../customAxios";
import { FAIL_TO_REISSUE_MESSAGE } from "../../../utils/constants";

export const postSaveArticle = createAsyncThunk<
    { status: boolean },
    {
        postId: number;
    }
    >("article/postSaveArticle", async (payload, ThunkOptions) => {
    const config = {
        params: { postId: payload.postId },
    };
    try {
        const {
            data: { data }, // status
        } = await authorizedCustomAxios.post(`/posts/save`, null, config);
        return data;
    } catch (error) {
        error === FAIL_TO_REISSUE_MESSAGE &&
        ThunkOptions.dispatch(authInfoActions.logout());
        throw ThunkOptions.rejectWithValue(error);
    }
});

export const deleteSaveArticle = createAsyncThunk<
    { status: boolean },
    {
        postId: number;
    }
    >("article/deleteSaveArticle", async (payload, ThunkOptions) => {
    const config = {
        params: { postId: payload.postId },
    };
    try {
        const {
            data: { data }, // status
        } = await authorizedCustomAxios.delete(`/posts/save`, config);
        return data;
    } catch (error) {
        error === FAIL_TO_REISSUE_MESSAGE &&
        ThunkOptions.dispatch(authInfoActions.logout());
        throw ThunkOptions.rejectWithValue(error);
    }
});
