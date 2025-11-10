import { createAsyncThunk } from '@reduxjs/toolkit';
import { authorizedCustomAxios } from "../../../customAxios";
import { RecentArticlesProps } from "./homeThunk.type";
import { FAIL_TO_REISSUE_MESSAGE } from "../../../utils/constants";
import { authInfoActions } from "../auth/AuthInfoSlice";

export const getHomeArticles = createAsyncThunk<PostType.ArticleStateProps[]>(
    "home/getHomeArticles",
    async (payload, ThunkOptions) => {
        try {
            const {
                data: { data },
            }: RecentArticlesProps = await authorizedCustomAxios.get(
                `/posts/recent`,
            );
            const articlesState: PostType.ArticleStateProps[] = data.map(
                (article) => ({
                    ...article,
                    followLoading: false,
                    userName: article.userName ?? '', // provide a default if needed
                    imageUrl: article.imageUrl ?? ''
                }),
            );
            return articlesState;
        } catch (error) {
            error === FAIL_TO_REISSUE_MESSAGE &&
                ThunkOptions.dispatch(authInfoActions.logout());
            throw ThunkOptions.rejectWithValue(error);
        }
    }
);

export const postLike = createAsyncThunk<
    {
        status: number;
        code: string;
        message: string;
        errors?: [];
        data?: {
            status: boolean;
        };
    },
    // any,
    { postId: number }
    >("home/postLike", async (payload, ThunkOptions) => {
    const config = {
        params: {
            postId: payload.postId,
        },
    };
    try {
        const { status, data } = await authorizedCustomAxios.post(
            `/posts/like`,
            null,
            config,
        );
        return data;
    } catch (error) {
        error === FAIL_TO_REISSUE_MESSAGE &&
        ThunkOptions.dispatch(authInfoActions.logout());
        throw ThunkOptions.rejectWithValue(error);
    }
});

export const deleteLike = createAsyncThunk<
    {
        status: number;
        code: string;
        message: string;
        errors?: [];
        data?: {
            status: boolean;
        };
    },
    { postId: number }
    >("home/deleteLike", async (payload, ThunkOptions) => {
    const config = {
        params: {
            postId: payload.postId,
        },
    };
    try {
        const { data } = await authorizedCustomAxios.delete(
            `/posts/like`,
            config,
        );
        return data;
    } catch (error) {
        error === FAIL_TO_REISSUE_MESSAGE &&
        ThunkOptions.dispatch(authInfoActions.logout());
        throw ThunkOptions.rejectWithValue(error);
    }
});
