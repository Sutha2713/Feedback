// Sentiment Analysis Service

export const analyzeSentiment = (averageRating) => {
  if (averageRating >= 4.5) {
    return {
      sentiment: 'Very Positive',
      color: '#4caf50',
      description: 'Excellent performance with high satisfaction'
    };
  } else if (averageRating >= 3.5) {
    return {
      sentiment: 'Positive',
      color: '#8bc34a',
      description: 'Good performance with room for minor improvements'
    };
  } else if (averageRating >= 2.5) {
    return {
      sentiment: 'Neutral',
      color: '#ffc107',
      description: 'Satisfactory performance but needs attention'
    };
  } else if (averageRating >= 1.5) {
    return {
      sentiment: 'Negative',
      color: '#ff9800',
      description: 'Below expectations, requires significant improvement'
    };
  } else {
    return {
      sentiment: 'Very Negative',
      color: '#f44336',
      description: 'Poor performance, immediate action required'
    };
  }
};

export const generateSuggestions = (averages, questions) => {
  const suggestions = [];

  Object.keys(averages).forEach(questionIdx => {
    const rating = parseFloat(averages[questionIdx]);

    if (rating < 3.0) {
      const question = questions[parseInt(questionIdx)] || '';

      if (question.toLowerCase().includes('outcome') || question.toLowerCase().includes('objective')) {
        suggestions.push('Clearly define and communicate course objectives at the beginning of the semester');
      } else if (question.toLowerCase().includes('content') || question.toLowerCase().includes('syllabus')) {
        suggestions.push('Update course content to include recent developments and industry trends');
      } else if (question.toLowerCase().includes('teaching') || question.toLowerCase().includes('method')) {
        suggestions.push('Incorporate more interactive teaching methods and real-world examples');
      } else if (question.toLowerCase().includes('practical') || question.toLowerCase().includes('lab')) {
        suggestions.push('Balance theoretical content with more hands-on practical sessions');
      } else if (question.toLowerCase().includes('assessment') || question.toLowerCase().includes('evaluat')) {
        suggestions.push('Improve transparency in assessment and provide timely feedback to students');
      } else if (question.toLowerCase().includes('material') || question.toLowerCase().includes('resource')) {
        suggestions.push('Provide additional learning resources including digital materials and references');
      } else {
        suggestions.push('Address areas of concern as highlighted in student feedback');
      }
    }
  });

  return [...new Set(suggestions)].slice(0, 5);
};

export const performSentimentAnalysis = async (averages, questions) => {
  const values = Object.values(averages).map(v => parseFloat(v));
  const overallAverage = values.reduce((a, b) => a + b, 0) / values.length;
  const sentiment = analyzeSentiment(overallAverage);
  const suggestions = generateSuggestions(averages, questions);

  const strengths = overallAverage >= 3.5 ? [
    'Strong understanding of core concepts demonstrated',
    'Effective communication and delivery methods',
    'Good student engagement and participation'
  ] : [];

  return {
    overallRating: overallAverage.toFixed(2),
    sentiment,
    suggestions,
    detailedAnalysis: {
      strengths,
      improvements: suggestions
    }
  };
};