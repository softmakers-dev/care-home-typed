import UserName from "../UserName";
import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { ReactComponent as ThreeDots } from "../../../assets/Svgs/threeDots.svg";
import { useAppDispatch, useAppSelector } from "../../../store/Hooks";
import { modalActions } from "../../../store/ducks/modal/modalSlice";
import Loading from "../Loading";
import StoryCircle from "../StoryCircle";

const StyledArticleHeader = styled.header`
    height: 60px;
    padding: 16px;
    display: flex;
    align-items: center;
    position: relative;
    border-bottom: 1px solid ${(props) => props.theme.color.bd_gray};

    .header-content {
        flex: 1;
        margin-left: 14px;
        a {
            text-decoration: none;
            display: block;
        }
        & > a {
            font-size: 12px;
            line-height: 15px;
            cursor: pointer;
        }
        & > .header-mainContent {
            display: flex;
        }
        .header-followBox {
            display: flex;
            align-items: center;
            & > span {
                margin: 0 4px;
            }
            & > button {
                display: flex;
                justify-content: center;
                align-items: center;
                margin-left: 2px;
                color: ${(props) => props.theme.color.blue};
            }
        }
    }
    .header-dots {
        position: absolute;
        right: 4px;
        top: 50%;
        transform: translateY(-50%);
        width: 24px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
    }
`;

const HEADER_STORY_CIRCLE = 42 / 64;

interface ArticleHeaderProps {
    memberImageUrl: string;
    memberUsername: string;
    postId: number;
    location?: string;
    isFollowing: boolean;
    followLoading: boolean;
}

const ArticleHeader = ({
   memberImageUrl,
   memberUsername,
   postId,
   location,
   isFollowing,
   followLoading,
}: ArticleHeaderProps) => {

    const myUsername = useAppSelector(
        (state) => state.authInfo.userInfo?.memberUsername,
    );
    const dispatch = useAppDispatch();

    const mouseEnterHandler = async (
        event: React.MouseEvent<HTMLSpanElement | HTMLDivElement>,
    ) => {
        if (!event) return;
        const { top, bottom, left } =
            event.currentTarget.getBoundingClientRect();
    };

    const mouseLeaveHandler = () => {
        dispatch(modalActions.mouseNotOnHoverModal());
        setTimeout(() => dispatch(modalActions.checkMouseOnHoverModal()), 500);
    };

    return (
        <StyledArticleHeader>
            <StoryCircle
                type="default" // 백엔드 소통하여 읽었는지 여부 확인
                avatarUrl={memberImageUrl}
                username={memberUsername}
                scale={HEADER_STORY_CIRCLE}
                onMouseEnter={mouseEnterHandler}
                onMouseLeave={mouseLeaveHandler}
            />
            <div className="header-content">
                <div className="header-mainContent">
                    <UserName
                        onMouseEnter={mouseEnterHandler}
                        onMouseLeave={mouseLeaveHandler}
                    >
                        <Link to={`/profile/${memberUsername}`}>
                            {memberUsername}
                        </Link>
                    </UserName>
                </div>
                <Link to={`/explore/locations/:id/${location}`}>
                    {/* location id */}
                    {location}
                </Link>
            </div>
            <div
                className="header-dots"
                onClick={() =>
                    dispatch(
                        modalActions.startArticleMenuModal({
                            postId: postId,
                            memberUsername,
                            memberImageUrl,
                            isFollowing,
                        }),
                    )
                }
            >
                <ThreeDots />
            </div>
        </StyledArticleHeader>
    );
}

export default React.memo(ArticleHeader);
