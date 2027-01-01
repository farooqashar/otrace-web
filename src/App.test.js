import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

vi.mock("@okta/okta-react", () => ({
  LoginCallback: () => null,
  useOktaAuth: () => ({ authState: null }),
}));

vi.mock("./firebase/firebase", () => ({ db: {} }));

function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

test("renders the home page and sign-in option for a signed-out visitor", () => {
  renderAt("/");

  expect(screen.getByRole("heading", { name: "Welcome to OTrace" })).toBeVisible();
  expect(screen.getByRole("button", { name: "Login" })).toBeVisible();
});

test.each(["/not-found", "/consent-manage"])(
  "redirects a signed-out visitor from %s to the home page",
  async (path) => {
    renderAt(path);

    expect(await screen.findByRole("heading", { name: "Welcome to OTrace" })).toBeVisible();
  }
);
