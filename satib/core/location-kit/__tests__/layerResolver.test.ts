import { createLayerResolver } from '../resolve/pipeline/factory';
import type { Layer, LayerContext } from '../resolve/pipeline/types';

describe('createLayerResolver', () => {
  it('runs layers in order and short-circuits on first non-null result', async () => {
    const calls: string[] = [];
    const layer1: Layer<number, string> = async () => {
      calls.push('layer1');
      return null;
    };
    const layer2: Layer<number, string> = async () => {
      calls.push('layer2');
      return 'hit';
    };
    const layer3: Layer<number, string> = async () => {
      calls.push('layer3');
      return 'should-not-run';
    };

    const resolver = createLayerResolver([layer1, layer2, layer3]);
    const result = await resolver(1, Object.freeze({}) as LayerContext);

    expect(result).toBe('hit');
    expect(calls).toEqual(['layer1', 'layer2']);
  });

  it('allows abort-aware layers to skip heavy work and continue to fallback', async () => {
    const abortController = new AbortController();
    abortController.abort();

    const heavyLayer: Layer<number, string> = async (_input, context) => {
      if (context.abortSignal?.aborted) {
        return null;
      }
      return 'heavy-result';
    };
    const fallbackLayer: Layer<number, string> = async () => 'fallback';

    const resolver = createLayerResolver([heavyLayer, fallbackLayer]);
    const context = Object.freeze({ abortSignal: abortController.signal }) as LayerContext;
    const result = await resolver(1, context);

    expect(result).toBe('fallback');
  });

  it('returns null when all layers return null', async () => {
    const resolver = createLayerResolver<number, string>([
      async () => null,
      async () => null,
    ]);
    const result = await resolver(1, Object.freeze({}) as LayerContext);
    expect(result).toBeNull();
  });
});
