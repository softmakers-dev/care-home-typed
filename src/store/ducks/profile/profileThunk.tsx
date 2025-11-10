import { createAsyncThunk } from "@reduxjs/toolkit";
import { authorizedCustomAxios } from "../../../customAxios";
import { FAIL_TO_REISSUE_MESSAGE } from "../../../utils/constants";
import { authInfoActions } from "../auth/AuthInfoSlice";
import { increaseExtraPostPage } from "./profileSlice";
import { RootState } from "../../store";

export const lookUpUserProfile = createAsyncThunk<
    Profile.MemberProfileProps,
    {
        username: string;
    }
>("profile/lookUpUserProfile", async (payload, ThunkOptions) => {
    try {
        const { data } = await authorizedCustomAxios.get(
            `/accounts/${payload.username}`,
        );

        return data.data;
    } catch (error) {
        error === FAIL_TO_REISSUE_MESSAGE &&
        ThunkOptions.dispatch(authInfoActions.logout());
        throw ThunkOptions.rejectWithValue(error);
    }
});

export const getPosts = createAsyncThunk<
    Profile.PostType[],
    {
        username: string;
    },
    { state: RootState }
    >(
    "profile/getPost",
    async (payload, { getState, dispatch, rejectWithValue }) => {
        try {
            const currentCategory = getState().profile.currentCategory;

            let url = "";
            switch (currentCategory) {
                case "uploaded":
                    url = `/accounts/${payload.username}/posts/recent`;
                    break;
                case "tagged":
                    url = `/accounts/${payload.username}/posts/tagged/recent`;
                    break;
                case "saved":
                    url = `/accounts/posts/saved/recent`;
                    break;
            }

            const { data } = await authorizedCustomAxios.get(url);
            return data.data;
        } catch (error) {
            error === FAIL_TO_REISSUE_MESSAGE && dispatch(authInfoActions.logout());
            throw rejectWithValue(error);
        }
    },
);

export const getExtraPosts = createAsyncThunk<
    Profile.PostType[],
    {
        page: number;
        username: string|undefined;
    },
    { state: RootState }
    >(
    "profile/getExtraPosts",
    async (payload, { getState, dispatch, rejectWithValue }) => {
        const config = {
            params: {
                page: payload.page,
            },
        };
        try {
            const currentCategory = getState().profile.currentCategory;

            let url = "";
            switch (currentCategory) {
                case "uploaded":
                    url = `/accounts/${payload.username}/posts`;
                    break;
                case "tagged":
                    url = `/accounts/${payload.username}/posts/tagged`;
                    break;
                case "saved":
                    url = `/accounts/posts/saved`;
                    break;
            }
            const {
                data: {
                    data: { content: data, empty },
                },
            } = await authorizedCustomAxios.get(url, config);

            if (empty) {
                throw rejectWithValue("게시물이 더 이상 존재하지 않습니다.");
            }
            dispatch(increaseExtraPostPage());
            return data;
        } catch (error) {
            error === FAIL_TO_REISSUE_MESSAGE && dispatch(authInfoActions.logout());
            throw rejectWithValue(error);
        }
    },
);
