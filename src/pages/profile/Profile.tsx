import styled from "styled-components";
import React, { useEffect } from "react";

import ProfileHeader from "../../components/Profile/Header/ProfileHeader";
import Article from "../../components/common/Article/Article";
import { getPosts, lookUpUserProfile } from "../../store/ducks/profile/profileThunk";
import { useAppDispatch } from "../../store/Hooks";
import { useParams } from "react-router-dom";
import { resetExtraPostPage } from "../../store/ducks/profile/profileSlice";

const Layout = styled.main`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    background-color: #fafafa;

    .container {
        flex-grow: 1;
        margin: 0 auto 30px;
        max-width: 935px;
    }

    @media (min-width: 736px) {
        .container {
            padding: 30px 20px 0;
            width: calc(100% - 40px);
            box-sizing: content-box;
        }
    }
`;

const Profile = () => {
    const { username } = useParams<{ username: string }>();
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(lookUpUserProfile({ username: username ?? "" }));
    }, [dispatch, username]);

    // 게시글들을 가져와 줍니다.
    useEffect(() => {
        const getPost = async () => {
            if( username !== undefined ) {
                await dispatch(getPosts({ username: username }));
            }
        };
        dispatch(resetExtraPostPage());
        getPost();
    }, [dispatch, username]);

    return (
        <Layout>
            <div className="container">
                <ProfileHeader />
            </div>
        </Layout>
    );
}

export default Profile;
