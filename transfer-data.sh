#!/bin/bash
export STRAPI_TRANSFER_URL=https://rational-ants-0cfeb91b41.strapiapp.com
export STRAPI_TRANSFER_TOKEN=be3d7bca0e3f15af2531ed55dca46d0e41baf18c4f1e7ae1fb94745c64526c088de0e69e79927dc2a8cc690a30d3a7a7477524f8565e1373a0fe14478a59adf9d51c29ab3676749780aee7aefe25646ce9d0b47975390e63ea3c377bbcb24648

# Answer prompts automatically: push (down arrow), then yes to confirm
echo -e "\x1B[B\n\ny" | npx strapi transfer
