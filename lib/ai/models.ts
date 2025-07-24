// model.ts - Fixed version
export enum ChatModelID {
  Chat = 'chat-model',
  Reasoning = 'chat-model-reasoning',
  Deepseek = 'deepseekcoderv2',
  Title = 'title-model',
  Artifact = 'artifact-model',
}

export const DEFAULT_CHAT_MODEL: ChatModelID = ChatModelID.Chat;

export type ModelProvider = 'xai' | 'mindaeon' | 'mock';

export interface ChatModel {
  id: ChatModelID;
  name: string;
  description: string;
  provider: ModelProvider;
  source?: string;
  reasoning?: boolean;
}

export const chatModels: ChatModel[] = [
  {
    id: ChatModelID.Chat,
    name: 'Chat Model',
    description: 'Primary model for all-purpose chat',
    provider: 'xai',
    source: 'grok-2-vision-1212',
  },
  {
    id: ChatModelID.Reasoning,
    name: 'Reasoning Model',
    description: 'Uses advanced reasoning',
    provider: 'xai',
    source: 'grok-3-mini-beta',
    reasoning: true,
  },
  {
    id: ChatModelID.Deepseek,
    name: 'Deepseek Coder V2',
    description: 'Specialized model for code generation',
    provider: 'mindaeon',
    source: 'deepseekcoderv2',
  },
  {
    id: ChatModelID.Title,
    name: 'Title Model',
    description: 'Used to generate titles',
    provider: 'xai',
    source: 'grok-2-1212',
  },
  {
    id: ChatModelID.Artifact,
    name: 'Artifact Model',
    description: 'Used to generate artifacts',
    provider: 'xai',
    source: 'grok-2-1212',
  },
];

export const getChatModelById = (id: string): ChatModel | undefined =>
  chatModels.find((model) => model.id === id);
