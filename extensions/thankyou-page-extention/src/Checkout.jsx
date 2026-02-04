import '@shopify/ui-extensions/preact';
import { render } from 'preact';

import {
  useAppMetafields,
  useCartLineTarget,
} from '@shopify/ui-extensions/checkout/preact';

export default function extension() {
  render(<Extension />, document.body);
}

function Extension() {
  const cartLine = useCartLineTarget();

  // TEXT metafield
  const textMetafields = useAppMetafields({
    namespace: 'custom',
    key: 'thankyou_link_text',
    type: 'product',
  });

  // URL metafield
  const urlMetafields = useAppMetafields({
    namespace: 'custom',
    key: 'thankyou_link_url',
    type: 'product',
  });

  const productId = cartLine?.merchandise?.product?.id?.split('/').pop();

  const textField = textMetafields.find(
    (entry) => entry.target.id === productId
  );

  const urlField = urlMetafields.find(
    (entry) => entry.target.id === productId
  );

  if (!textField || !urlField) return null;

  return (
    <s-text>
      <s-link href={urlField.metafield.value}>
        {textField.metafield.value}
      </s-link>
    </s-text>
  );
}
