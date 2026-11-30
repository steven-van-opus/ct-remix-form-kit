import { createRoot, on } from "remix/component";
import { jsx, jsxs } from "remix/component/jsx-runtime";
import { draftRequest } from "./draft.mjs";

function RequestPreview(handle) {
  return () => {
    const { request } = handle.props;
    return jsxs("section", {
      class: "preview",
      "aria-live": "polite",
      children: [
        jsx("h2", { children: "Request preview" }),
        request
          ? jsxs("dl", { children: [
              jsx("dt", { children: "Project" }),
              jsx("dd", { children: request.title }),
              jsx("dt", { children: "Format" }),
              jsx("dd", { children: request.format }),
              jsx("dt", { children: "Notes" }),
              jsx("dd", { children: request.notes || "No notes provided" }),
            ] })
          : jsx("p", { children: "Submit the form to see the handoff." }),
      ],
    });
  };
}

function RequestKit(handle) {
  let request;
  let error = "";
  return () => jsxs("div", {
    children: [
      jsxs("header", { children: [
        jsx("p", { class: "eyebrow", children: "CREATORS TOOLBOX" }),
        jsx("h1", { children: "Remix Form Kit" }),
        jsx("p", { children: "Draft an asset request with reusable Remix components." }),
      ] }),
      jsxs("div", { class: "workspace", children: [
        jsxs("form", {
          mix: on("submit", (event) => {
            event.preventDefault();
            try {
              request = draftRequest(new FormData(event.currentTarget));
              error = "";
            } catch (failure) {
              error = failure.message;
            }
            handle.update();
          }),
          children: [
            jsx("h2", { children: "Asset request" }),
            jsxs("label", { children: [
              "Project",
              jsx("input", { name: "title", required: true, maxlength: 80, value: "Studio North screening" }),
            ] }),
            jsxs("label", { children: [
              "Format",
              jsxs("select", { name: "format", children: [
                jsx("option", { children: "Screening poster" }),
                jsx("option", { children: "Social crop" }),
                jsx("option", { children: "Title card" }),
              ] }),
            ] }),
            jsxs("label", { children: [
              "Notes",
              jsx("textarea", { name: "notes", rows: 4, maxlength: 300, value: "Use blue and marigold. Leave room for the venue lockup." }),
            ] }),
            jsx("button", { type: "submit", children: "Preview request" }),
            jsx("p", { class: "error", role: "alert", children: error }),
          ],
        }),
        jsx(RequestPreview, { request }),
      ] }),
    ],
  });
}

createRoot(document.querySelector("#app")).render(jsx(RequestKit, {}));
