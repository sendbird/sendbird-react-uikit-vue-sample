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
Replace the value of `APP_ID` in `src/views/HomeView.vue` with your Sendbird application ID.

### Allow the sample to connect
New Sendbird applications block the following by default. This sample needs them, so turn them on in a **test application**.

In the [Sendbird Dashboard](https://dashboard.sendbird.com), select your application, go to **Settings > Application > Security**, and change:

1. **Access token permission**: select **Read & Write**, so the sample can log in with only a user ID.
2. **Access control list**: turn on **Allow retrieving user list**, so the sample can show users to invite.

Select **Save** in each section.

A user who has been issued a token always needs it, so log in with a user ID that has none.

> **Warning**: With these settings, anyone who has your application ID can log in as any user who has no token, and can list your users. Don't use them in production. Select **Deny login**, turn off **Allow retrieving user list**, and authenticate users with a token.

### Compile and Hot-Reload for Development

```sh
npm run dev
```