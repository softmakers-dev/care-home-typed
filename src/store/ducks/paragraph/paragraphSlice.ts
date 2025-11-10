import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: ParagraphType.ParagraphStateProps = {
    isDataFetching: true,
    recentPosts: [],
    replyParentObj: null,
    articleObj: {
        followingMemberUsernameLikedPost: null, // 내가 팔로우한 사람 중에서 이 글을 좋아한 사람 있으면 보내줌
        member: {
            id: 0,
            username: "",
            name: "",
            image: {
                imageUrl: "",
                imageType: "",
                imageName: "",
                imageUUID: "",
            },
            hasStory: false,
        },
        userId: 0,
        userName: '',
        imageUrl: '',
        postBookmarkFlag: false, // 내가 북마크 했는지
        postCommentsCount: 0,
        content: "",
        postId: 0,
        postImages: [],
        postLikeFlag: false, // 내가 좋아요 했는지
        postLikesCount: 0,
        createdAt: "",
        hashtagsOfContent: [],
        mentionsOfContent: [],
        likeOptionFlag: true, // 좋아요, 조회수를 공개할 것인지(false면 본인만 확인 가능)
        commentOptionFlag: true, // 댓글 기능을 활성화 여부
        following: false,
        followLoading: false,
        recentComments: [],
        comments: [],
    },
};

const paragraphSlice = createSlice({
    name: "post",
    initialState,
    reducers: {
        resetParagraph: (state) => {
            return initialState;
        },
        setArticle: (state, action: PayloadAction<PostType.ArticleProps>) => {
            state.articleObj = {
                ...action.payload,
                followLoading: false,
                recentComments: action.payload.recentComments.slice(0, 2),
                comments: action.payload.recentComments,
            };
            state.isDataFetching = false;
        },
        setRecentPosts: (state, action: PayloadAction<Profile.PostType[]>) => {
            state.recentPosts = action.payload;
        },
        startReply: (
            state,
            action: PayloadAction<ParagraphType.ReplyParentObjType>,
        ) => {
            state.replyParentObj = action.payload;
        },
        finishReply: (state) => {
            state.replyParentObj = null;
        },
        setNextComments: (
            state,
            action: PayloadAction<PostType.CommentType[]>,
        ) => {
            state.articleObj.comments.push(...action.payload);
        },
        writeNewComment: (
            state,
            action: PayloadAction<{
                comment: PostType.CommentType;
                parentId?: number;
            }>,
        ) => {
            if (!action.payload.parentId) {
                state.articleObj.comments.unshift(action.payload.comment);
                state.articleObj.recentComments.unshift(action.payload.comment);
            } else {
                state.replyParentObj = null;
                state.articleObj.comments.forEach((comment) => {
                    if (comment.id === action.payload.parentId) {
                        comment.repliesCount++;
                        if (comment.replies) {
                            comment.replies.unshift(action.payload.comment);
                        } else {
                            comment.replies = [action.payload.comment];
                        }
                    }
                });
            }
        },
        deleteComment: (
            state,
            action: PayloadAction<{ commentId: number }>,
        ) => {
            state.articleObj.comments = state.articleObj.comments.filter(
                (comment) => comment.id !== action.payload.commentId,
            );
            state.articleObj.comments.forEach((comment) => {
                if (comment.replies) {
                    comment.replies = comment.replies.filter(
                        (reply) => reply.id !== action.payload.commentId,
                    );
                }
            });
        },
        setReplies: (
            state,
            action: PayloadAction<{
                replies: PostType.CommentType[];
                parentId: number;
            }>,
        ) => {
            state.articleObj.comments.forEach((comment) => {
                if (comment.id === action.payload.parentId) {
                    // if ( comment.replies ) {
                    //     comment.replies.push(...action.payload.replies);
                    //     // Correct: always return a new array reference!
                    //     // comment.replies = [action.payload.replies, ...(comment.replies || [])];
                    // } else {
                    //     comment.replies = action.payload.replies;
                    // }
                    // 1. Get the current replies (or an empty array if none exist)
                    const existingReplies = comment.replies || [];

                    // 2. Filter the new replies (action.payload.replies)
                    //    - Keep only the new replies whose IDs are NOT found in existingReplies.
                    const newRepliesToInsert = action.payload.replies.filter((newReply) => {
                        // Check if ANY existing reply has the same ID as the new reply
                        const isDuplicate = existingReplies.some((existingReply) => existingReply.id === newReply.id);
                        return !isDuplicate; // Return TRUE for non-duplicates
                    });
                    // 3. Insert the filtered (non-duplicate) replies
                    if ( existingReplies.length > 0 ) {
                        // Array.prototype.push works with Immer
                        existingReplies.push(...newRepliesToInsert);
                    } else {
                        // Set the replies array to the non-duplicate replies
                        comment.replies = newRepliesToInsert;
                    }
                }
            });
        },
    },
    // extraReducers: (build) => {},
});

export const paragraphReducer = paragraphSlice.reducer;

export const paragraphActions = paragraphSlice.actions;
