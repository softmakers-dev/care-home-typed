import { closeModal } from "../../../../store/ducks/direct/DirectSlice";
import { useAppDispatch, useAppSelector } from "../../../../store/Hooks";
import React from "react";
import styled from "styled-components";
import {
    deleteRoom,
    reissueChatList,
} from "../../../../store/ducks/direct/DirectThunk";

interface ModalButtonContentProps {
    actionName: string;
    actionHandler?: () => void; // message 삭제에서 사용
    onModalOff?: () => void;
}

const ModalButtonContentContainer = styled.div`
    margin-top: 1rem;
    display: flex;
    flex-direction: column;

    button:first-child {
        color: #ed4956;
        font-weight: 700;
    }

    button {
        min-height: 48px;
        border-top: 1px solid rgba(var(--b6a, 219, 219, 219), 1);
        font-weight: 400;
    }
`;

const ModalButtonContent = ({
    actionName,
    actionHandler,
    onModalOff,
}: ModalButtonContentProps) => {

    return(
        <></>
    );
}

export default ModalButtonContent;
