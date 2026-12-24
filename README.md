# Sendbird UIKit Vue Sample
A sample project that demonstrates how to get Sendbirds React UIKit running in a Vue 3 application.

![Screen shot](screenshot.png?raw=true "Title")


See this blog post for more information. 

See the application running [here](https://stackblitz.com/edit/sendbird-uikit-vue).

## Project Setup

```sh
npm install
```

### Use your own Sendbird application
Replace the value of `APP_ID` in `src/const.js` with your Sendbird application ID.

### Create test users and access tokens
The sample logs in with a user ID and an access token. Use the [Sendbird CLI](https://tools.docs.sendbird.com/readme/quickstart) 0.7.0 or later, which requires Node.js 22.23.4+ (22.x) or 24.22.1+ (24.x), to create three test users with an access token. In `sendbird setup`, select the application you use for this sample and save it as the default.

```bash
npm install -g @sendbird/cli@latest
sendbird setup
sendbird chat user create --user-id sample-user-1 --nickname "Sample User 1" --profile-url "" --issue-access-token true --secret-output ~/sample-user-1.json --yes
sendbird chat user create --user-id sample-user-2 --nickname "Sample User 2" --profile-url "" --issue-access-token true --secret-output ~/sample-user-2.json --yes
sendbird chat user create --user-id sample-user-3 --nickname "Sample User 3" --profile-url "" --issue-access-token true --secret-output ~/sample-user-3.json --yes
```

Each command saves the user to a new file in your home directory. Open the file, and use the `access_token` value to log in.

The sample shows the users in `TEST_USERS` in `src/const.js` when you create a channel or invite members. If you create users with other IDs, change `TEST_USERS` to match.

To get a token for an existing user, run the following command. It replaces the user's current token. The output file must not exist yet, so use a new file name each time.

```bash
sendbird chat user token issue --id USER_ID --secret-output ~/USER_ID-token.json --yes
```

The sample keeps the access token only in memory, so enter it again each time you reload the page. Don't put an access token in source code, `.env` files, or URLs.

### Compile and Hot-Reload for Development

```sh
npm run dev
```
