import axios from 'axios';

export interface YuqueUser {
  id: number;
  name: string;
  login: string;
  description?: string;
  avatar_url: string;
}

export interface YuqueRepo {
  id: number;
  name: string;
  slug: string;
  description?: string;
  namespace: string;
  public: boolean;
  created_at: string;
  updated_at: string;
}

export interface YuqueDoc {
  id: number;
  slug: string;
  title: string;
  description?: string;
  format: 'markdown' | 'lake' | 'html';
  body: string;
  body_draft: string;
  created_at: string;
  updated_at: string;
  word_count: number;
}

export class YuqueClient {
  private baseURL = 'https://www.yuque.com/api/v2';
  private token: string;

  constructor(token: string) {
    this.token = token;
  }

  private async request<T>(endpoint: string, options: any = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;

    try {
      const response = await axios({
        url,
        headers: {
          'X-Auth-Token': this.token,
          'Content-Type': 'application/json',
          'User-Agent': 'Yuque-MCP-Server/1.0.0',
          ...options.headers,
        },
        ...options,
      });

      return response.data.data || response.data;
    } catch (error: any) {
      throw new Error(`Yuque API Error: ${error.response?.data?.message || error.message}`);
    }
  }

  // 获取用户信息
  async getUser(): Promise<YuqueUser> {
    return this.request<YuqueUser>('/user');
  }

  // 获取知识库列表
  async getRepos(userId?: string): Promise<YuqueRepo[]> {
    const endpoint = userId ? `/users/${userId}/repos` : '/user/repos';
    return this.request<YuqueRepo[]>(endpoint);
  }

  // 获取文档列表
  async getDocs(repoId: number, options?: { limit?: number; offset?: number }): Promise<YuqueDoc[]> {
    const params = new URLSearchParams();
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());

    const endpoint = `/repos/${repoId}/docs${params.toString() ? '?' + params.toString() : ''}`;
    return this.request<YuqueDoc[]>(endpoint);
  }

  // 获取文档详情
  async getDoc(docId: number): Promise<YuqueDoc> {
    return this.request<YuqueDoc>(`/docs/${docId}`);
  }

  // 创建文档
  async createDoc(repoId: number, title: string, content: string, format: 'markdown' | 'lake' | 'html' = 'markdown'): Promise<YuqueDoc> {
    return this.request<YuqueDoc>(`/repos/${repoId}/docs`, {
      method: 'POST',
      data: {
        title,
        slug: title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        body: content,
        format,
      },
    });
  }

  // 更新文档
  async updateDoc(docId: number, title?: string, content?: string, format?: 'markdown' | 'lake' | 'html'): Promise<YuqueDoc> {
    const data: any = {};
    if (title) data.title = title;
    if (content) data.body = content;
    if (format) data.format = format;

    return this.request<YuqueDoc>(`/docs/${docId}`, {
      method: 'PUT',
      data,
    });
  }

  // 删除文档
  async deleteDoc(docId: number): Promise<void> {
    await this.request(`/docs/${docId}`, {
      method: 'DELETE',
    });
  }

  // 搜索文档
  async searchDocs(query: string, repoId?: number): Promise<YuqueDoc[]> {
    const params = new URLSearchParams({ q: query });
    if (repoId) params.append('repo_id', repoId.toString());

    return this.request<YuqueDoc[]>(`/search/docs?${params.toString()}`);
  }
}