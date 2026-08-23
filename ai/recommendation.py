import webbrowser
import os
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

@app.route('/', methods=['GET'])
def health():
    return jsonify({
        'status': 'AI Recommendation Service is running',
        'version': '1.0.0',
        'endpoint': '/recommend'
    })

def print_header():
    os.system('cls' if os.name == 'nt' else 'clear')
    print('\n' + '='*60)
    print('🤖 AI CAREER RECOMMENDATION SERVICE STARTED')
    print('='*60)
    print('\n✅ Service running successfully!\n')
    print(f'💡 Base URL:        http://localhost:8000')
    print(f'🔬 API Endpoint:    http://localhost:8000/recommend')
    print(f'❤️  Health Check:   http://localhost:8000/\n')
    print('='*60)
    print('\n💡 Tip: Send POST request to http://localhost:8000/recommend')
    print('   with aptitudeScore, marks, interests, and skills\n')
    print('='*60 + '\n')

if __name__ == '__main__':
    print_header()
    
    # Auto-open browser to health endpoint
    try:
        webbrowser.open('http://localhost:8000/')
        print('🌐 Browser opened automatically!\n')
    except Exception as e:
        print(f'⚠️  Could not auto-open browser. Please open manually.\n')
    
    app.run(host='0.0.0.0', port=8000, debug=False)
