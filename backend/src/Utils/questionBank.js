// Question bank for all feedback types

export const getCourseQuestions = () => {
  return [
    "Relevance of this course to the B.Tech CSBS programme",
    "Appropriateness of course content",
    "Readiness of the student to learn the course",
    "Books and materials recommended",
    "Availability of the faculty for out of class assistance",
    "Syllabus coverage as per the course plan",
    "Effective utilization of class hour with full preparation",
    "Use of active learning methods and innovative teaching learning practices",
    "Effective communication and punctuality",
    "Appropriate questions at the correct level of course outcomes",
    "Challenging and varied questions for assignments",
    "Promptness in evaluating answer scripts",
    "Unbiased and fairness in assessment",
    "Discussion of assessment expectations"
  ];
};

export const getFacultyQuestions = () => {
  return [
    "Importance and relevance of the course to industry and societal needs",
    "Formulation of Course Outcomes, Assessment Pattern, and mapping of Program Outcomes",
    "Appropriateness of course content to course outcomes",
    "Contribution of course content to design thinking and critical analysis",
    "Adequacy of time for effective coverage of syllabus/lab experiments",
    "Proficiency level of student in prerequisites",
    "Availability of text books and other reference materials",
    "Availability and use of software and hardware for the conduct of Laboratory experiments"
  ];
};

export const getFacultyFeedbackQuestions = () => {
  return [
    "Were the prescribed course outcomes achievable within the given syllabus?",
    "Was the syllabus content balanced across theoretical and practical components?",
    "Did students actively participate and engage with the course material?",
    "The time allotted for each unit or topic was appropriate",
    "The available references and lab resources were sufficient for the course",
    "Students faced difficulties in understanding specific topics or concepts",
    "The assessment methods effectively evaluated student learning outcomes"
  ];
};

// Group questions into report sections for charting
export const getCourseQuestionGroups = () => {
  return {
    "Course Relevance and Content": [0, 1, 2, 3],
    "Content Delivery": [4, 5, 6, 7, 8],
    "Assessment": [9, 10, 11, 12, 13]
  };
};

export const getFacultyQuestionGroups = () => {
  return {
    "Course Relevance and Content": [0, 1, 2, 3],
    "Content Delivery": [4, 5, 6, 7]
  };
};

export const getFacultyFeedbackGroups = () => {
  return {
    "Course Outcomes and Syllabus": [0, 1, 2, 3],
    "Resources and Assessment": [4, 5, 6]
  };
};