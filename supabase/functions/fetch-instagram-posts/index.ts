import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const username = 'cupe5536';
    const rapidApiKey = 'b4208b3cd6msh8d4a149205f825fp1f5d9bjsn5d0fed2153e9';

    const response = await fetch(
      'https://instagram120.p.rapidapi.com/api/instagram/posts',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-rapidapi-host': 'instagram120.p.rapidapi.com',
          'x-rapidapi-key': rapidApiKey,
        },
        body: JSON.stringify({
          username: username,
          maxId: '',
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Instagram API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const edges = data.result?.edges || [];

    if (edges.length === 0) {
      return new Response(
        JSON.stringify({ success: true, count: 0, message: 'No posts found' }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    let savedCount = 0;
    for (const edge of edges.slice(0, 20)) {
      try {
        const node = edge.node;
        const isCarousel = node.media_type === 8;
        let carouselImages = null;

        if (isCarousel && node.carousel_media) {
          carouselImages = node.carousel_media.map((media: any) => 
            media.image_versions2?.candidates?.[0]?.url || ''
          ).filter((url: string) => url !== '');
        }

        const postData = {
          id: node.pk || node.id,
          username: username,
          caption: node.caption?.text || '',
          media_url: node.image_versions2?.candidates?.[0]?.url || '',
          media_type: isCarousel ? 'carousel' : node.media_type === 2 ? 'video' : 'image',
          permalink: `https://www.instagram.com/p/${node.code}/`,
          timestamp: new Date(node.taken_at * 1000).toISOString(),
          updated_at: new Date().toISOString(),
          carousel_images: carouselImages,
        };

        const { error } = await supabase
          .from('instagram_posts')
          .upsert(postData, { onConflict: 'id' });

        if (!error) {
          savedCount++;
        }
      } catch (postError) {
        console.error('Error saving post:', postError);
      }
    }

    return new Response(
      JSON.stringify({ success: true, count: edges.length, saved: savedCount }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error fetching Instagram posts:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});