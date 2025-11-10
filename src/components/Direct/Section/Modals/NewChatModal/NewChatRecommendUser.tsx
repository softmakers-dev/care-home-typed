import { changeSearchUser } from "../../../../../store/ducks/common/commonSlice";
import {
    selectNewChatUser,
    unSelectNewChatUser,
} from "../../../../../store/ducks/direct/DirectSlice";
import { useAppDispatch, useAppSelector } from "../../../../../store/Hooks";
import { ReactComponent as CheckedCircle } from "../../../../../assets/Svgs/checkedCircle.svg";
import { ReactComponent as Circle } from "../../../../../assets/Svgs/circle.svg";

import React from "react";
import styled from "styled-components";

const NewChatRecommendUserContainer = styled.div`
    padding: 8px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    .user-info {
        display: flex;

        .user-image {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            margin-right: 12px;
        }

        .user-name-container {
            display: flex;
            flex-direction: column;
            justify-content: space-evenly;

            .user-memberUsername {
                font-weight: 600;
            }

            .user-memberName {
                color: #8e8e8e;
            }
        }
    }
`;

const NewChatRecommendUser = ({ user }: CommonType.searchResultType) => {
    const { selectedNewChatUsers } = useAppSelector((state) => state.direct);
    const dispatch = useAppDispatch();
    if (!user) return null;

    const selectNewChatUserHandler = () => {
        // 이미 선택했다면 제거해줍니다.
        if (selectedNewChatUsers.includes(user?.userName)) {
            dispatch(unSelectNewChatUser(user?.userName));
        } else {
            dispatch(selectNewChatUser(user?.userName));
            dispatch(changeSearchUser(""));
        }
    };

    return(
        <NewChatRecommendUserContainer onClick={selectNewChatUserHandler}>
            <div className="user-info">
                <img
                    src={user.userName}
                    alt="avatarImg"
                    className="user-image"
                />
                <div className="user-name-container">
                    <span className="user-memberUsername">
                        {user.userName}
                    </span>
                    <span className="user-memberName">{user.name}</span>
                </div>
            </div>
            <div className="circle-svg">
                {selectedNewChatUsers.includes(user.userName) ? (
                    <CheckedCircle />
                ) : (
                    <Circle />
                )}
            </div>
        </NewChatRecommendUserContainer>
    );
}

export default NewChatRecommendUser;
