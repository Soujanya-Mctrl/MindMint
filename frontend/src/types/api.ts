export interface SynthesisRequest {
    userId: string;
    content: string;
    options: {
        format: 'summary' | 'flashcards' | 'quiz';
        depth: 'brief' | 'detailed';
    };
}

export interface SynthesisResponse {
    id: string;
    blocks: Array<{
        type: 'text' | 'flashcard' | 'mcq';
        content: any;
    }>;
    status: 'processing' | 'completed' | 'failed';
}
