import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
  type LanguageModelV2,
} from 'ai';
import { xai } from '@ai-sdk/xai';
import { createOpenAI } from '@ai-sdk/openai';
import { isTestEnvironment } from '../constants';

import { chatModels, ChatModelID } from './models';

import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from './models.test';

// Create a custom provider for Mindaeon
const mindaeon = createOpenAI({
  baseURL: 'https://api.mindaeon.com/v1',
  apiKey: process.env.MINDAEON_API_KEY,
});

// Helper to ensure LanguageModelV2 compatibility
const ensureModelV2 = (model: any): LanguageModelV2 => {
  if (!model.supportedUrls) {
    return {
      ...model,
      supportedUrls: [],
      supportsImageUrls: model.supportsImageUrls ?? false,
    };
  }
  return model;
};

// Map of test mocks
const testModelMap: Record<ChatModelID, LanguageModelV2> = {
  [ChatModelID.Chat]: chatModel,
  [ChatModelID.Reasoning]: reasoningModel,
  [ChatModelID.Title]: titleModel,
  [ChatModelID.Artifact]: artifactModel,
  [ChatModelID.Deepseek]: chatModel, // fallback mock
};

// Dynamically build languageModels from chatModels metadata
const languageModels = Object.fromEntries(
  chatModels.map(({ id, provider, source, reasoning }) => {
    let model: LanguageModelV2;

    if (isTestEnvironment) {
      model = ensureModelV2(testModelMap[id]);
    } else {
      if (provider === 'xai') {
        const xaiModel = xai(source!);
        model = reasoning
          ? wrapLanguageModel({
              model: xaiModel,
              middleware: extractReasoningMiddleware({ tagName: 'think' }),
            })
          : xaiModel;
      } else if (provider === 'mindaeon') {
        model = ensureModelV2(mindaeon(source!));
      } else {
        throw new Error(`Unknown provider for model ${id}`);
      }
    }

    return [id, model];
  }),
);

export const myProvider = customProvider({
  languageModels,
  imageModels: isTestEnvironment
    ? {}
    : {
        'small-model': xai.imageModel('grok-2-image'),
      },
});

// Debug log
if (process.env.NODE_ENV !== 'production') {
  console.log(
    `[Provider] Loaded ${isTestEnvironment ? 'test' : 'prod'} models:`,
    Object.keys(languageModels),
  );
}
