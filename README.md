# ShinAPI for n8n

Search Japanese web pages from [n8n](https://n8n.io) with [ShinAPI](https://shinapi.com), in a workflow or as an AI
agent's tool. A search returns passages as their publishers wrote them, each with its page's address, its publisher and
a credit line.

## Install

In n8n, open **Settings > Community Nodes**, choose **Install**, and enter `@shinapi/n8n-nodes-shinapi`.

## Credentials

Make a key in the [ShinAPI console](https://console.shinapi.com), then add a **ShinAPI API** credential in n8n and paste the
key. Saving the credential tests the key with one search, charged to its workspace's balance like any other.

## Search

The **ShinAPI** node has one action, **Search web pages**:

- **Query**: what to search for, in Japanese. Only pages written in Japanese are indexed, so translate a question in
  another language first; keep names such as NISA or iPhone as written.
- **Max Results**: how many documents to return, from 1 to 32. The default is 8.
- **Simplify**: on by default, each result gives its title, url, publisher, published_date, license, attribution and
  content. Turn it off for every field, the score, author, image and favicon among them.
- **Options**: **Include Domains** searches only the sites named, **Exclude Domains** leaves sites out, and **Exclude
  Text** leaves out passages holding a phrase. Separate several with commas: `,`, `，` and `、` all part them.

The node gives one item a result, the best first. Where nothing answers, it gives one item with an empty `results`, and
a `hint` where the search can tell why: `ask_in_japanese` means the query was a sentence in another language.

## As an AI agent's tool

Connect the node to an **AI Agent** as a tool. Set **Query** to let the model define it, so the model writes the query,
and tell the model in the agent's prompt to search in Japanese. The agent reads the results and can answer in any
language. Show the `attribution` of each result you use.

## What it sends

Each search sends its query and options to `https://api.shinapi.com/v1/search` with your key. The privacy policy is at
https://shinapi.com/en/privacy/, and the docs are at https://docs.shinapi.com.

## License

MIT
