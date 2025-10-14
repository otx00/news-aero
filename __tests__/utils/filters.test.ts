import { filterArticles, getPopularArticles, getRecentArticles } from '../../src/services/mockData';
import { mockArticles } from '../../src/services/mockData';

describe('Article Filters', () => {
  it('should filter articles by category', () => {
    const filtered = filterArticles(mockArticles, { category: 'airlines' });
    
    expect(filtered.every((article) => article.category === 'airlines')).toBe(true);
  });

  it('should filter articles by region', () => {
    const filtered = filterArticles(mockArticles, { region: 'west' });
    
    expect(filtered.every((article) => article.region === 'west')).toBe(true);
  });

  it('should filter articles by search term', () => {
    const filtered = filterArticles(mockArticles, { searchTerm: 'Ethiopian' });
    
    expect(filtered.length).toBeGreaterThan(0);
    expect(
      filtered.some((article) =>
        article.title.toLowerCase().includes('ethiopian')
      )
    ).toBe(true);
  });

  it('should get popular articles sorted by score', () => {
    const popular = getPopularArticles(mockArticles, 3);
    
    expect(popular.length).toBeLessThanOrEqual(3);
    // Check that articles are sorted by popularity score
    for (let i = 0; i < popular.length - 1; i++) {
      expect(popular[i].popularityScore).toBeGreaterThanOrEqual(
        popular[i + 1].popularityScore
      );
    }
  });

  it('should get recent articles sorted by date', () => {
    const recent = getRecentArticles(mockArticles, 3);
    
    expect(recent.length).toBeLessThanOrEqual(3);
    // Check that articles are sorted by date (most recent first)
    for (let i = 0; i < recent.length - 1; i++) {
      const date1 = new Date(recent[i].publishedAt);
      const date2 = new Date(recent[i + 1].publishedAt);
      expect(date1.getTime()).toBeGreaterThanOrEqual(date2.getTime());
    }
  });
});

