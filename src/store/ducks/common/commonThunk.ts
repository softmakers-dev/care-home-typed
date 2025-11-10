import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import { authorizedCustomAxios } from "../../../customAxios";
import { FAIL_TO_REISSUE_MESSAGE } from "../../../utils/constants";
import { authInfoActions } from "../auth/AuthInfoSlice";

export const searchUser = createAsyncThunk<
    CommonType.searchResultType[],
    {
        keyword: string;
    },
    { state: RootState }
    >(
    "common/searchUser",
    async (payload, { getState, dispatch, rejectWithValue }) => {
        const config = {
            params: { text: payload.keyword },
        };
        try {
            const { data } = await authorizedCustomAxios.get(
                `/topsearch`,
                config,
            );
            console.log("data.data: ", data.data);
            return data.data;
        } catch (error) {
            error === FAIL_TO_REISSUE_MESSAGE && dispatch(authInfoActions.logout());
            throw rejectWithValue(error);
        }
        // // 1. Define your mock data structure
        // const mockSearchResult: CommonType.searchResultType[] = [
        //     { id: 1, username: "Michael", profileImageUrl: "url/michael.jpg" },
        //     { id: 2, username: "dlwl", profileImageUrl: "url/dlwl.jpg" },
        //     { id: 3, username: "testuser", profileImageUrl: "url/test.jpg" }
        // ];
        //
        // // Optional: Introduce a small delay to simulate network latency
        // await new Promise(resolve => setTimeout(resolve, 500));
        //
        // // 2. Return the mock data
        // return mockSearchResult;
    },
);

export const getSearchRecord = createAsyncThunk<
    CommonType.searchResultType[],
    void,
    { state: RootState }
    >(
    "common/getSearchRecord",
    async (payload, { getState, dispatch, rejectWithValue }) => {
        try {
            const { data } = await authorizedCustomAxios.get(
                "/topsearch/recent/top",
            );

            return data.data.content;
        } catch (error) {
            error === FAIL_TO_REISSUE_MESSAGE && dispatch(authInfoActions.logout());
            throw rejectWithValue(error);
        }

    },
);

/**
 * Transforms a single old search result object into the new format.
 * Renames user_id -> id and userName -> username.
 * * @param oldResult The search result object received from the API.
 * @returns The transformed NewSearchResult object.
 */
const transformSearchResult = (oldResult: OldSearchResult): NewSearchResult => {

    // Type Narrowing: Only perform the transformation if it's a "USER" type
    if (oldResult.dtype === "USER" && oldResult.user) {

        // Destructure to extract and rename the specific properties
        const { user_id, userName, ...restOfUser } = oldResult.user;

        return {
            ...oldResult, // Retain dtype and other top-level properties
            user: {
                id: user_id,       // Mapping: user_id -> id
                username: userName, // Mapping: userName -> username
                ...restOfUser      // Include any other user properties
            } as NewUser // Assert the new type for the user object
        } as NewSearchResult; // Assert the final type
    }

    // For non-USER types (like HASHTAG), return the original object
    // and rely on TypeScript's structural compatibility.
    return oldResult as NewSearchResult;
};

// --- 1. Old Interfaces (What is received from the API) ---
interface OldUser {
    user_id: number;
    userName: string;
    // Add other properties that might exist
}

interface OldSearchResult {
    dtype: "USER" | "HASHTAG"; // Assuming the dtype for this case is "USER"
    user?: OldUser;
    // Add other properties for HASHTAG results if they exist
}


// --- 2. New Interfaces (What is desired for the front-end) ---
interface NewUser {
    id: number;       // Renamed
    username: string; // Renamed
}

interface NewSearchResult {
    dtype: "USER" | "HASHTAG";
    user?: NewUser;
    // Add other properties for HASHTAG results if they exist
}
