

// List registered webhook subscriptions — used at boot
const GET_WEBHOOK_SUBSCRIPTIONS = `query WebhookSubscriptions($first: Int!) {
  webhookSubscriptions(first: $first) {
    edges {
      node {
        id
        topic
        endpoint {
          __typename
          ... on WebhookHttpEndpoint { callbackUrl }
        }
      }
    }
  }
}
`;
// First N products 
const GET_PRODUCTS = `query Products($first: Int!) {
  products(first: $first) {
    edges {
      node {
        id
        title
        handle
        status
      }
    }
  }
}
`;

export { GET_WEBHOOK_SUBSCRIPTIONS, GET_PRODUCTS };
