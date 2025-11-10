import styled from "styled-components";
import React, { useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/Hooks";
import { modalActions } from "../../../store/ducks/modal/modalSlice";
import { authorizedCustomAxios } from "../../../customAxios";
import Loading from "../Loading";
import Comment from "./Comment";
import StringFragmentWithMentionOrHashtagLink from "../StringFragmentWithMentionOrHashtagLink";
import UserName from "../UserName";
import { ReactComponent as MoreCommentsButton } from "../../../assets/Svgs/moreComments.svg";
import { paragraphActions } from "../../../store/ducks/paragraph/paragraphSlice";

interface StyledMainProps {
    $isInLargerArticle: boolean;
}

const StyledMain = styled.div<StyledMainProps>`
    padding: 0 ${(props) => (props.$isInLargerArticle ? 0 : `16px`)};
    .articleMain__content {
        .article-likeInfo {
            margin-bottom: 8px;
            span {
                font-weight: ${(props) => props.theme.font.bold};
            }
        }
        .article-textBox {
            padding-bottom: ${({ $isInLargerArticle }) =>
    $isInLargerArticle ? "20px" : "4px"};
            button {
                font-weight: normal;
            }
        }
    }
    .article-text button,
    .article-commentsBox .article-commentsNum {
        color: ${(props) => props.theme.font.gray};
    }
`;

interface GetCommentsResponseType extends AxiosType.ResponseType {
    data: {
        content: PostType.CommentType[];
        first: boolean;
        last: boolean;
    };
}

interface MainProps {
    followingUserWhoLikesArticle: null | string;
    likesCount: number;
    memberImageUrl: string;
    memberUsername: string;
    content: string;
    commentsCount: number;
    mentions: string[];
    hashtags: string[];
    likeOptionFlag: boolean;
    isInLargerArticle?: boolean;
    comments: PostType.CommentType[];
    postId: number;
}

const ArticleMain = ({
     followingUserWhoLikesArticle,
     likesCount,
     memberImageUrl,
     memberUsername,
     content,
     commentsCount,
     mentions,
     hashtags,
     likeOptionFlag,
     isInLargerArticle = false,
     comments,
     postId,
 }: MainProps) => {
    const [isFullText, setIsFullText] = useState(
        isInLargerArticle ? true : false,
    );
    const myUsername = useAppSelector(
        ({ authInfo }) => authInfo.userInfo?.memberUsername,
    );
    const [currentCommentPage, setCurrentCommentPage] = useState(1);
    const [isLastComment, setIsLastComment] = useState(
        false
    );
    const [isCommentsFetching, setIsCommentsFetching] = useState(false);

    const dispatch = useAppDispatch();
    const isTextLineBreak = useMemo(() => content.includes("\n"), [content]);
    const textArray = useMemo(
        () => (isTextLineBreak ? content.split("\n") : [content]),
        [content, isTextLineBreak],
    );
    const textSpan = useMemo(
        () =>
            !isFullText ? (
                <span>
                    <StringFragmentWithMentionOrHashtagLink
                        str={textArray[0]}
                        mentions={mentions}
                        hashtags={hashtags}
                    />
                </span>
            ) : (
                textArray.map((line: string, index: number) => {
                    return (
                        <span key={index}>
                            <StringFragmentWithMentionOrHashtagLink
                                str={line}
                                mentions={mentions}
                                hashtags={hashtags}
                            />
                            <br />
                        </span>
                    );
                })
            ),
        [ textArray, mentions, hashtags ],
    );

    const mouseEnterHandler = async (
        event:
            | React.MouseEvent<HTMLSpanElement>
            | React.MouseEvent<HTMLDivElement>,
        memberUsername: string,
    ) => {
        const { top, bottom, left } =
            event.currentTarget.getBoundingClientRect();
        if (!event) return;
    };

    const mouseLeaveHandler = () => {
        dispatch(modalActions.mouseNotOnHoverModal());
        setTimeout(() => dispatch(modalActions.checkMouseOnHoverModal()), 100);
    };

    const getFullText = () => setIsFullText(true);

    const LikeText = ({
                          followingUserWhoLikesArticle,
                          likesCount,
                      }: {
        followingUserWhoLikesArticle: string | null;
        likesCount: number;
    }) => {
        if (followingUserWhoLikesArticle) {
            return (
                <div>
                    <UserName
                        onMouseEnter={(event) =>
                            mouseEnterHandler(
                                event,
                                followingUserWhoLikesArticle,
                            )
                        }
                        onMouseLeave={mouseLeaveHandler}
                    >
                        {followingUserWhoLikesArticle}
                    </UserName>
                    님
                    {likesCount > 1 &&
                        `외 ${(<span>{likesCount - 1}명</span>)}`}
                    이 좋아합니다
                </div>
            );
        } else {
            return <span>좋아요 {likesCount}개</span>;
        }
    };

    const fetchMoreComments = async () => {
        if (isLastComment) return;
        try {
            setIsCommentsFetching(true);
            const {
                data: {
                    data: { content, last },
                },
            } = await authorizedCustomAxios.get<GetCommentsResponseType>(
                `/comments/posts/${postId}`,
                { params: { page: currentCommentPage + 1 } },
            );
            setIsLastComment(last);
            setCurrentCommentPage((prev) => prev + 1);
        } catch (error) {
            console.log(error);
        } finally {
            setIsCommentsFetching(false);
        }
    };

    return (
        <>
            <StyledMain $isInLargerArticle={isInLargerArticle}>
                <div className="articleMain__content">
                    { ( likeOptionFlag ) && (
                        <div className="article-likeInfo">
                            <LikeText
                                followingUserWhoLikesArticle={
                                    followingUserWhoLikesArticle
                                }
                                likesCount={likesCount}
                            />
                        </div>
                    ) }
                    <div className="article-textBox">
                        <span className="article-text">
                            <>
                                {textSpan}
                                {isTextLineBreak && !isFullText && (
                                    <>
                                        ...&nbsp;
                                        <button onClick={getFullText}>
                                            더 보기
                                        </button>
                                    </>
                                )}
                            </>
                        </span>
                    </div>
                    {isInLargerArticle || (
                        <ul className="article-commentsBox">
                            {comments.map((comment) => (
                                <Comment
                                    key={comment.id}
                                    commentObj={comment}
                                    onMouseEnter={mouseEnterHandler}
                                    onMouseLeave={mouseLeaveHandler}
                                    commentType="recent"
                                />
                            ))}
                        </ul>
                    )}
                </div>
            </StyledMain>
            {isInLargerArticle && (
                <ul className="article__comments">
                    {comments.map((comment) => (
                        <Comment
                            key={comment.id}
                            commentObj={comment}
                            onMouseEnter={mouseEnterHandler}
                            onMouseLeave={mouseLeaveHandler} // 임시
                            commentType="comment"
                        />
                    ))}
                    {isLastComment || (
                        <button
                            className="article__moreCommentsBtn"
                            onClick={fetchMoreComments}
                            disabled={isCommentsFetching}
                        >
                            {isCommentsFetching ? (
                                <Loading size={24} />
                            ) : (
                                <MoreCommentsButton />
                            )}
                        </button>
                    )}
                </ul>
            )}
        </>
    );
}

export default ArticleMain;
