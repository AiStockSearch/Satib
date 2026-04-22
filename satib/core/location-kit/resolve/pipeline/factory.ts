import type { Layer, LayerContext } from './types';

export function createLayerResolver<TInput, TOutput>(layers: Array<Layer<TInput, TOutput>>): Layer<TInput, TOutput> {
  return async (input: TInput, context: LayerContext): Promise<TOutput | null> => {
    for (const layer of layers) {
      const result = await layer(input, context);
      if (result !== null) {
        return result;
      }
    }
    return null;
  };
}
