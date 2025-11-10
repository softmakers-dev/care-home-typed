import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { deleteLike, getHomeArticles, postLike } from "./homeThunk";

const initialState: HomeType.homeStateProps = {
    storiesScrollPosition: "left",
    articles: [],
    isLoading: true,
    isExtraArticleLoading: false,
    extraArticlesCount: 0,
    isAsyncError: false,
    hoveredUser: null,
    isCopiedNotification: false,
};

const homeSlice = createSlice({
    name: "home",
    initialState,
    reducers: {
        notificateIsCopied: (state) => {
            state.isCopiedNotification = true;
        },
        closeIsCopiedNotification: (state) => {
            state.isCopiedNotification = false;
        },
        changeStoriesScrollPosition: (
            state,
            action: PayloadAction<HomeType.StoriesScrollPositionType>,
        ) => {
            state.storiesScrollPosition = action.payload;
        },
        increaseExtraArticlesCount: (state) => {
            state.extraArticlesCount++;
        },
        updateUploadedArticle: (
            state,
            action: PayloadAction<PostType.ArticleProps>,
        ) => {
            state.articles.unshift({
                ...action.payload,
                followLoading: false,
            });
        },
        updateRecentComments: (
            state,
            action: PayloadAction<{
                comment: PostType.CommentType;
                postId: number;
            }>,
        ) => {
            state.articles.forEach((article) => {
                if (article.postId === action.payload.postId) {
                    article.recentComments.unshift(action.payload.comment);
                }
            });
        },
    },
    extraReducers: (build) => {
        build
            .addCase(getHomeArticles.pending, (state) => {
                state.isLoading = true;
                state.isAsyncError = false;
            })
            .addCase(getHomeArticles.fulfilled, (state, action) => {
                state.articles = action.payload;
                state.isLoading = false;
            })
            .addCase(getHomeArticles.rejected, (state) => {
                state.isLoading = false;
                state.isAsyncError = true;
            })
            .addCase(postLike.pending, (state) => {
                state.isAsyncError = false;
            })
            .addCase(postLike.fulfilled, (state, action) => {
                // 1. Get the postId from the original payload (you might need to adjust how the thunk works
                // to return the payload ID or status data)
                const postId = action.meta.arg.postId;
                // 2. Find the index of the article to update
                const articleIndex = state.articles.findIndex(article => article.postId === postId);
                // 3. If found, update the 'likeCount' and 'isLiked' status for JUST that article
                if (articleIndex !== -1) {
                    // Use Immer (built into Redux Toolkit) to safely mutate the draft state
                    state.articles[articleIndex].postLikesCount += 1; // Or toggle it based on status
                    state.articles[articleIndex].postLikeFlag = true;
                }
            })
            .addCase(postLike.rejected, (state, action) => {
                state.isAsyncError = true;
            })
            .addCase(deleteLike.pending, (state) => {
                state.isAsyncError = false;
            })
            .addCase(deleteLike.rejected, (state, action) => {
                state.isAsyncError = true;
            });
    }
});

export const homeReducer = homeSlice.reducer;
export const homeActions = homeSlice.actions;

