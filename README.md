# OTrace Web

### This is a model example of the OTrace Protocol via a web interface. It consists of several components and pages that can be used by various parties in the OTrace Protocol, such as data recipient, data provider, and the consumer. The goal here is to utilize the different concepts that make up the OTrace protocol in action via an interface rather than manually calling any particular endpoint.

## OTrace Protocol

In order to improve trust in the open banking ecosystem, the OTrace protocol provides the ability for consumers to track how data is being used and shared, even (and especially) across organizational boundaries. Traceability will help achieve reliable, scalable detection of data misuse, leading to both better internal processes and more effective intervention by enforcement authorities when necessary.

## Tech Stack

React is the fundamental web framework being utilized in this deployment written mainly through JavaScript in coordination with tools like CSS (styling), HTML (web language), and Material UI (styling components). The database being utlized that persists the results of these web pages and user profiles in the model example is the Firebase Cloudstore Database. The web app is deployed on the Vercel platform and auto-deploys [HERE](https://otrace-web.vercel.app/).

## Getting Started (For a User)

To get started with using the different pages of the web app and going through different interfaces/use cases, please go to the [web app](https://otrace-web.vercel.app/) and go through the different pages. First, you will need to click "Login" and then login to the platform or sign up as either a consumer, data provider, or data recipient. After creating an account, you can go to the relevant page by clicking on the navbar and following any instructions, such as managing consents and viewing attestations for a consumer. These are persisted in a database.

## Getting Started (For a Developer)

### Structure

The root `index.html` is Vite's HTML entry point, and the `public` folder holds static assets. The `src` folder has the main code for the web app.The `src/components` folder has the different React components for the web app, such as home page, conset management page, etc. The `src/firebase` folder has the `firebase.js` file that intializes and sets up a Firebase data base connection. The `auth.js` file handles the login authentication for the web app when the user tries to login. The `oktaConfig.js` file sets up the Okta application setup. The `src/utils` folder contains some utility files for various tasks. In particular, the `fides.js` file stores the data ontology and taxonomical data structures from the Fides project. The `util.js` file is the wrapper file to hold various helper functions, such as validating email. The `App.js` is the main logic point of the application with many different routing logic to allow different routes like `/introduction` to be accessible based on the role of the logged in person. The `index.js` is the very main entry point of the entire web app that simply loads the app.

### Running Locally

With Node.js 20.19+ or 22.13+, install the dependencies with `npm ci`. Create a local `.env` file containing the existing `REACT_APP_*` settings from `src/firebase/firebase.js` and `src/oktaConfig.js`. Firebase settings can be acquired by emailing ipri-contact@mit.edu. These same variable names are used at build time on Vercel.

Run `npm start` and open the local URL printed by Vite (normally `http://localhost:3000`). Use `npm test` to run Vitest and `npm run build` to write a production build to `build/`.

### Contributing Open-Source

All aspects of improvements can be made by opening pull requests.
