import React from 'react';
import { modalActions } from "./store/ducks/modal/modalSlice";
import Notifications from "./styles/UI/Notification";
import HoverModal from "./components/Home/Modals/HoverModal";
import ArticleMenuModal from "./components/Home/Modals/ArticleMenuModal";
import { useAppDispatch, useAppSelector } from "./store/Hooks";

const ModalsInEveryRoutes = () => {

    // const {
        // home: { isCopiedNotification },
        // modal: {
            // activatedModal,
            // memberUsername,
            // postId,
            // miniProfile,
            // memberImageUrl,
            // isArticleAloneModalOn
    //     },
    // } = useAppSelector((state) => state);
    const isCopiedNotification = useAppSelector((state) => state.home.isCopiedNotification);
    const activatedModal = useAppSelector((state) => state.modal.activatedModal);
    const memberUsername = useAppSelector((state) => state.modal.memberUsername);
    const postId = useAppSelector((state) => state.modal.postId);
    const memberImageUrl = useAppSelector((state) => state.modal.memberImageUrl);
    const miniProfile = useAppSelector((state) => state.modal.miniProfile);
    const isArticleAloneModalOn = useAppSelector((state) => state.modal.isArticleAloneModalOn);

    const dispatch = useAppDispatch();

    const hoverModalMouseEnterHandler = () => {
        dispatch(modalActions.mouseOnHoverModal());
    };
    const hoverModalMouseLeaveHandler = () => {
        dispatch(modalActions.mouseNotOnHoverModal());
        setTimeout(() => dispatch(modalActions.checkMouseOnHoverModal()), 500);
    };

    return (
        <>
            { isCopiedNotification && (
                <Notifications text="링크를 클립보드에 복사했습니다." />
            ) }
            { miniProfile && (
                <HoverModal
                    onMouseEnter={hoverModalMouseEnterHandler}
                    onMouseLeave={hoverModalMouseLeaveHandler}
                    miniProfile={miniProfile}
                />
            ) }
            { activatedModal === "articleMenu" && memberUsername && postId && (
                <ArticleMenuModal
                    onModalOn={() =>
                        dispatch(modalActions.maintainModalon("articleMenu"))
                    }
                    onModalOff={() =>
                        dispatch(modalActions.changeActivatedModal(null))
                    }
                    postId={postId}
                />
            ) }
        </>
    );
}

export default ModalsInEveryRoutes;
