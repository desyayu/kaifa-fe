import { generateLearningPath } from '../learning-path.service';

describe('generateLearningPath', () => {
  it('creates a personalized path from module topics and excludes assessment', async () => {
    const result = await generateLearningPath({
      item_id: 'module-1',
      module_title: 'Introducing Yourself',
      topics: ['Greetings', 'Personal Information', 'Assessment'],
    });

    expect(result.level).toBe('B1');
    expect(result.score).toBe(82);
    expect(result.items).toHaveLength(2);
    expect(result.items.map((item) => item.title)).toEqual(['Greetings', 'Personal Information']);
  });

  it('uses a complete fallback path when the module has no topics', async () => {
    const result = await generateLearningPath({
      item_id: 'module-2',
      module_title: 'Formal Communication',
    });

    expect(result.items).toHaveLength(4);
    expect(result.items[0]?.id).toBe('path-1');
  });
});
