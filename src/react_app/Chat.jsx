import { useEffect } from "react";
import SendbirdApp from "@sendbird/uikit-react/App";
import "@sendbird/uikit-react/dist/index.css";
import useSendbirdStateContext from "@sendbird/uikit-react/useSendbirdStateContext";
import { getSdk } from "@sendbird/uikit-react/sendbirdSelectors";
import { APP_ID, TEST_USERS } from "../const";

// Shows TEST_USERS instead of requesting the user list of your application.
// UIKit calls this each time it opens the user list, so it returns a new query every time.
const userListQuery = () => {
    let hasNext = true;
    return {
        get hasNext() {
            return hasNext;
        },
        isLoading: false,
        next: async () => {
            hasNext = false;
            return TEST_USERS;
        },
    };
};

const ChatInner = (props) => {
    const state = useSendbirdStateContext();
    const sdk = getSdk(state);
    const currentUser = sdk && sdk.currentUser;

    useEffect(() => {
        if (!currentUser) return;
        props.setSbUserInfo(currentUser);

        const getTotalUnreadMessageCount = async () => {
            const count = await sdk.groupChannel.getTotalUnreadMessageCount();
            props.setUnreadMessageCount(count);
        };
        getTotalUnreadMessageCount();
    }, [currentUser]);

    return null;
};

const Chat = (props) => {
    return (
        <SendbirdApp
            appId={APP_ID}
            userId={props.user.userId}
            accessToken={props.user.accessToken}
            nickname={props.user.nickname}
            userListQuery={userListQuery}
            eventHandlers={{ connection: { onFailed: props.onLoginFailed } }}
        >
            <ChatInner
                setSbUserInfo={props.setSbUserInfo}
                setUnreadMessageCount={props.setUnreadMessageCount}
            />
        </SendbirdApp>
    );
};

export default Chat;