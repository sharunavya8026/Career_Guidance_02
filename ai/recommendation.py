from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.get_json() or {}
    aptitude_score = int(data.get('aptitudeScore', 0))
    marks = int(data.get('marks', 0))
    interests = data.get('interests', [])
    skills = data.get('skills', [])

    if aptitude_score >= 7 or marks >= 80:
        stream = 'Science'
    elif aptitude_score >= 4 or marks >= 60:
        stream = 'Commerce'
    else:
        stream = 'Arts'

    return jsonify({
        'bestStream': stream,
        'bestDegreeCourse': 'Computer Science' if stream == 'Science' else 'Business Administration' if stream == 'Commerce' else 'Fine Arts',
        'careerPath': 'Data Scientist/Software Engineer' if stream == 'Science' else 'Business Analyst/Marketing Manager' if stream == 'Commerce' else 'Designer/Content Strategist',
        'governmentJobs': ['SSC', 'Bank PO', 'State PSC'],
        'privateJobs': ['Software Engineer', 'Marketing Executive', 'Data Analyst'],
        'higherEducation': ['M.Tech', 'MBA', 'Masters in Design'],
        'certifications': ['Google Data Analytics', 'AWS Cloud Practitioner'],
        'explanation': f'Best stream is {stream} based on aptitude {aptitude_score}, marks {marks}, interests {interests}, and skills {skills}.'
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)
