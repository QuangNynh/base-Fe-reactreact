import api from '@/config/axios';

interface TranscriptResponse {
  videoId: string;
  transcript: any;
  success: boolean;
  error?: string;
}

class YouTubeService {
  async getTranscript(videoId: string): Promise<TranscriptResponse> {
    const response = await api.post(
      `${import.meta.env.VITE_SERVER_LOCAL}youtube/transcript`,
      { videoId }
    );
    return response.data;
  }

  async getTranscripts(videoIds: string[]): Promise<TranscriptResponse[]> {
    const response = await api.post(
      `${import.meta.env.VITE_SERVER_LOCAL}youtube/transcripts`,
      { videoIds }
    );
    return response.data;
  }
}

export const youtubeService = new YouTubeService();
