import styled from "styled-components";
import { useEffect, useRef, useState } from "react";

import Card from "../../../styles/UI/Card/Card";
import useOnView from "../../../hooks/useOnView";
import { useAppDispatch, useAppSelector } from "../../../store/Hooks";
import { postLike, deleteLike } from "../../../store/ducks/home/homeThunk";
import ArticleMain from "./ArticleMain";
import ArticleHeader from "./ArticleHeader";
import ArticleGap from "./ArticleGap";
import ArticleCommentFormLayout from "./ArticleCommentFormLayout";
import ArticleImgSlider from "./ArticleImgSlider/ArticleImgSlider";
import ArticleMainIcons from "./ArticleMainIcons";

interface ArticleCardProps {
    $isModal: boolean;
}

const ArticleCard = styled(Card)<ArticleCardProps>`
    margin-bottom: ${({ $isModal }) => ($isModal ? 0 : "24px")};
`;

interface ArticleComponentPros {
    article: PostType.ArticleStateProps;
    isObserving: boolean;
    isModal?: boolean;
}

const Article = ({
     article,
     isObserving,
     isModal = false,
 }: ArticleComponentPros) => {

    const followingUserWhoLikesArticle =
        article.followingMemberUsernameLikedPost;
    const [isLiked, setIsliked] = useState(article.postLikeFlag);
    const [likesCount, setLikesCount] = useState(article.postLikesCount);
    const articleRef = useRef<HTMLDivElement | null>(null);
    const isVisible = useOnView(articleRef);

    const dispatch = useAppDispatch();
    const dispatchPostLike = async () => {
        try {
            await dispatch( postLike({ postId: article.postId }) ).unwrap();
        } catch (error) {
            setIsliked(false);
            setLikesCount((prev) => prev - 1);
        }
    };

    const dispatchDeleteLike = async () => {
        try {
            await dispatch(
                deleteLike({
                    postId: article.postId,
                }),
            ).unwrap();
        } catch (error) {
            setIsliked(true);
            setLikesCount((prev) => prev + 1);
        }
    };

    const toggleLikeHandler = (): void => {
        if (!isLiked) {
            setIsliked(true);
            setLikesCount((prev) => prev + 1);
            dispatchPostLike();
        } else {
            setIsliked(false);
            setLikesCount((prev) => prev - 1);
            dispatchDeleteLike();
        }
    };

    const changeToLikeHandler = (): undefined => {
        if (isLiked) return;
        setIsliked(true);
        setLikesCount((prev) => prev + 1);
        dispatchPostLike();
    };

    return (
        <ArticleCard as="article" ref={articleRef} $isModal={isModal}>
            <ArticleHeader
                memberImageUrl={article.imageUrl}
                memberUsername={article.userName} // dlwlrma
                postId={article.postId}
                isFollowing={article.following}
                followLoading={article.followLoading}
            />
            <ArticleImgSlider
                imageDTOs={article.postImages}
                onLike={ changeToLikeHandler }
            />
            <ArticleMainIcons
                isLiked={isLiked}
                isBookmarked={article.postBookmarkFlag}
                postId={article.postId}
                onToggleLike={toggleLikeHandler}
            />
            <ArticleMain
                followingUserWhoLikesArticle={followingUserWhoLikesArticle}
                likesCount={article.postLikesCount}
                memberImageUrl={article.imageUrl}
                memberUsername={article.userName} // dlwlram
                content={article.content}
                commentsCount={article.postCommentsCount}
                mentions={article.mentionsOfContent}
                hashtags={article.hashtagsOfContent}
                likeOptionFlag={article.likeOptionFlag}
                comments={article.recentComments}
                postId={article.postId}
            />
            <ArticleGap postUploadDate={article.createdAt} />
            {article.commentOptionFlag && (
                <ArticleCommentFormLayout
                    postId={article.postId}
                    isInLargerArticle={false}
                />
            )}
        </ArticleCard>
    );
}

export default Article;
