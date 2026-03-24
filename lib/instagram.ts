export async function publishToInstagram(imageUrls: string[], caption: string) {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const instagramAccountId = process.env.INSTAGRAM_ACCOUNT_ID;

  if (!accessToken || !instagramAccountId) {
    console.warn("Instagram credentials missing. Simulating publish success.");
    return { success: true, simulated: true, message: "Simulated Post to Instagram" };
  }

  try {
    // Note: To upload an image via Graph API, it must be hosted on a public URL.
    // For MVP, we assume `imageUrls` are accessible.
    
    // 1. Upload images to Facebook servers to get Item IDs
    const itemIds = await Promise.all(imageUrls.map(async (url) => {
      const res = await fetch(`https://graph.facebook.com/v19.0/${instagramAccountId}/media?image_url=${encodeURIComponent(url)}&is_carousel_item=true&access_token=${accessToken}`, {
        method: 'POST'
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      return data.id as string;
    }));

    // 2. Create a carousel container
    const childrenParam = itemIds.join(',');
    const containerRes = await fetch(`https://graph.facebook.com/v19.0/${instagramAccountId}/media?media_type=CAROUSEL&caption=${encodeURIComponent(caption)}&children=${childrenParam}&access_token=${accessToken}`, {
      method: 'POST'
    });
    const containerData = await containerRes.json();
    if (containerData.error) throw new Error(containerData.error.message);

    // 3. Publish the container
    const publishRes = await fetch(`https://graph.facebook.com/v19.0/${instagramAccountId}/media_publish?creation_id=${containerData.id}&access_token=${accessToken}`, {
      method: 'POST'
    });
    const publishData = await publishRes.json();
    if (publishData.error) throw new Error(publishData.error.message);

    return { success: true, id: publishData.id };
  } catch (error: any) {
    console.error("Instagram API Error:", error);
    return { success: false, error: error.message };
  }
}
