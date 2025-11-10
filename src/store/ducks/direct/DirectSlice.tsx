import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { lookUpChatList, makeRoom } from "./DirectThunk";

export interface InitialStateType {
    modal: Direct.modalType;
    view: Direct.currentSectionViewType;
    selectedChatItem: number | null;
    selectedNewChatUsers: string[];
    selectedRoom: Direct.RoomsProps | null;
    isLoading: boolean;
    chatList: Direct.ChatItem[];
    chatListPage: number;
    chatMessageList: Direct.MessageDTO[];
    chatMessageListPage: number;
    typingRoomList: { roomId: number; timer: number }[];
    renewScroll: boolean;
    subChatCount: number; // 채팅메시지 subscribe 를 통해서 읽은 개수입니다.
    messageScrollable: boolean;
    selectedMessageId: number | null; // 메세지 옆에 3개의 점을 클릭했을때 여러가지 action 을 처리해주기 위함입니다.
    closeModalSelectedMessageId: number | null; // 취소 모달을 위해.
}

const initialState: InitialStateType = {
    modal: null,
    view: "inbox",
    selectedChatItem: null,
    selectedNewChatUsers: [],
    selectedRoom: null,
    isLoading: false,
    chatList: [],
    chatMessageList: [],
    chatListPage: 1,
    chatMessageListPage: 1,
    typingRoomList: [],
    renewScroll: false,
    subChatCount: 0,
    messageScrollable: true,
    selectedMessageId: null,
    closeModalSelectedMessageId: null,
};

const directSlice = createSlice({
    name: "modal",
    initialState,
    reducers: {
        openModal: (state, action: PayloadAction<Direct.modalType>) => {
            state.modal = action.payload;
        },
        closeModal: (state) => {
            state.modal = null;
        },
        selectView: (
            state,
            action: PayloadAction<Direct.currentSectionViewType>,
        ) => {
            state.view = action.payload;
        },
        resetChatList: (state) => {
            state.chatList = [];
            state.chatListPage = 1;
        },
        selectChatItem: (state, action: PayloadAction<number | null>) => {
            state.selectedChatItem = action.payload;
        },
        // DM 추천 클릭하면 사람 이름 추가
        selectNewChatUser: (state, action: PayloadAction<string>) => {
            state.selectedNewChatUsers?.push(action.payload);
        },
        // DM 추천된사람 클릭하면 사람 이름 제거
        unSelectNewChatUser: (state, action: PayloadAction<string>) => {
            state.selectedNewChatUsers = state.selectedNewChatUsers.filter(
                (username) => username !== action.payload,
            );
        },
        // DM 추천된사람 목록 모달창 remount 시 빈배열로
        resetSelectNewChatUser: (state) => {
            state.selectedNewChatUsers = [];
        },
        setCloseModalSelectedMessageId: (state) => {
            state.closeModalSelectedMessageId = state.selectedMessageId;
        },
        setSelectedMessageId: (state, action: PayloadAction<number | null>) => {
            state.selectedMessageId = action.payload;
        },
        resetChatMessageList: (state) => {
            state.chatMessageList = [];
            state.chatMessageListPage = 1;
        },
        resetChatMessagePage: (state) => {
            state.chatMessageListPage = 1;
        },
        resetSubChatCount: (state) => {
            state.subChatCount = 0;
        },
        resetSelectedRoom: (state) => {
            state.selectedRoom = null;
        },
        addChatMessageItem: (state, action: PayloadAction<any>) => {
            state.renewScroll = true;
            state.chatMessageList.push(action.payload.data);
        },
        addSubChatCount: (state) => {
            state.subChatCount = state.subChatCount + 1;
        },
        deleteChatMessageItem: (state, action: PayloadAction<number>) => {
            state.chatMessageList = state.chatMessageList.filter(
                (chatMessageListItem) => {
                    return chatMessageListItem.messageId !== action.payload;
                },
            );
        },
        likeChatMessageItem: (
            state,
            action: PayloadAction<{
                messageId: number;
                userInfo: AuthType.UserInfo;
            }>,
        ) => {
            // 내가 좋아요 누른 메세지의 likemembers 에 내 정보를 추가해준다. 그래야 바로 반영이된다.
            state.chatMessageList.forEach((chatMessageItem) => {
                if (chatMessageItem.messageId === action.payload.messageId) {
                    chatMessageItem.likeMembers.push({
                        hasStory: false,
                        id: action.payload.userInfo.memberId,
                        image: {
                            imageName: "dummy",
                            imageType: "JPG",
                            imageUUID: "dasda-123-13",
                            imageUrl: action.payload.userInfo.memberImageUrl,
                        },
                        name: action.payload.userInfo.memberName,
                        username: action.payload.userInfo.memberUsername,
                    });
                    return;
                }
            });
        },
        unLikeChatMessageItem: (
            state,
            action: PayloadAction<{ messageId: number; memberId: number }>,
        ) => {
            // 내가 좋아요 취소 누른 메세지의 likemembers 에 내 정보를 삭제해준다. 그래야 바로 반영이된다.
            state.chatMessageList.forEach((chatMessageItem) => {
                // 내가 찾는 메세지라면
                if (chatMessageItem.messageId === action.payload.messageId) {
                    chatMessageItem.likeMembers =
                        chatMessageItem.likeMembers.filter((member) => {
                            return member.id !== action.payload.memberId;
                        });
                    return;
                }
            });
        },
    },
    extraReducers: (build) => {
        build
            .addCase(makeRoom.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(makeRoom.fulfilled, (state, action) => {
                state.isLoading = false;
                state.selectedRoom = action.payload;
                state.view = "chat";
            })
            .addCase(makeRoom.rejected, (state) => {
                state.isLoading = false;
            })
            .addCase(lookUpChatList.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(lookUpChatList.fulfilled, (state, action) => {

                if (state.chatListPage === 1) {
                    state.chatList = action.payload; // Replace for first page or full refresh
                } else {
                    // 스크롤을 아래로 하여 더받아올 경우
                    action.payload.forEach((chatListItem: any) => {
                        state.chatList.push(chatListItem);
                    });
                }
                state.chatListPage = state.chatListPage + 1;
                state.isLoading = false;
            })
            .addCase(lookUpChatList.rejected, (state) => {
                state.isLoading = false;
            })
    }
});

export const {
    openModal,
    closeModal,
    selectView,
    resetChatList,
    selectChatItem,
    selectNewChatUser,
    unSelectNewChatUser,
    resetSelectNewChatUser,
    setCloseModalSelectedMessageId,
    setSelectedMessageId,
    resetChatMessageList,
    resetChatMessagePage,
    resetSubChatCount,
    resetSelectedRoom,
    addChatMessageItem,
    addSubChatCount,
    deleteChatMessageItem,
    likeChatMessageItem,
    unLikeChatMessageItem
} = directSlice.actions;
export const directReducer = directSlice.reducer;
