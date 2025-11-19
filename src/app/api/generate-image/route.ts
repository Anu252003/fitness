import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const { prompt, type } = await request.json();

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
        }

        // Using Replicate API for image generation
        const apiKey = process.env.NEXT_PUBLIC_REPLICATE_API_TOKEN;

        if (!apiKey) {
            return NextResponse.json(
                { error: 'Replicate API token not configured' },
                { status: 500 }
            );
        }

        const response = await fetch('https://api.replicate.com/v1/predictions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${apiKey}`,
            },
            body: JSON.stringify({
                version: '9c6e97f01b50abd617f8cc5351f3882c1d7b66d450991ef1b4bace620cdfe18d', // Stable Diffusion 2.0
                input: {
                    prompt: prompt,
                    num_outputs: 1,
                    num_inference_steps: 50,
                    guidance_scale: 7.5,
                },
            }),
        });

        if (!response.ok) {
            const error = await response.json();
            return NextResponse.json(
                { error: error.detail || 'Failed to generate image' },
                { status: response.status }
            );
        }

        const prediction = await response.json();

        // Poll for completion if needed
        let finalPrediction = prediction;
        if (prediction.status === 'processing') {
            const maxAttempts = 30;
            let attempts = 0;

            while (finalPrediction.status === 'processing' && attempts < maxAttempts) {
                await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
                const pollResponse = await fetch(
                    `https://api.replicate.com/v1/predictions/${prediction.id}`,
                    {
                        headers: {
                            'Authorization': `Token ${apiKey}`,
                        },
                    }
                );

                if (pollResponse.ok) {
                    finalPrediction = await pollResponse.json();
                }
                attempts++;
            }
        }

        const imageUrl = finalPrediction.output?.[0] || null;

        return NextResponse.json({
            success: true,
            imageUrl,
            type,
        });
    } catch (error) {
        console.error('Image generation error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
