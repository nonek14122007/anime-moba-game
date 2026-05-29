// Random Joke Generator
// Using the Official Joke API

class JokeGenerator {
  constructor() {
    this.baseURL = 'https://official-joke-api.appspot.com';
    this.currentJoke = null;
    this.jokeCount = 0;
    this.isDarkMode = false;
    this.jokesRetrieved = 0;

    this.init();
  }

  init() {
    // Load saved preferences
    const saved = localStorage.getItem('jokeGeneratorPrefs');
    if (saved) {
      const prefs = JSON.parse(saved);
      this.isDarkMode = prefs.isDarkMode || false;
      this.jokeCount = prefs.jokeCount || 0;

      if (this.isDarkMode) {
        this.applyDarkMode();
      }
    }

    // Load initial joke
    this.getJoke();

    // Update counter display
    this.updateCounter();
  }

  async getJoke() {
    const category = document.getElementById('category').value;
    const container = document.getElementById('jokeContainer');
    const errorContainer = document.getElementById('errorContainer');

    // Clear error
    errorContainer.innerHTML = '';

    // Show loading
    container.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <p>Loading a joke for you...</p>
      </div>
    `;

    try {
      let url;
      if (category === 'any') {
        url = `${this.baseURL}/random_joke`;
      } else {
        url = `${this.baseURL}/jokes/${category}/random`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      this.currentJoke = {
        setup: data.setup,
        punchline: data.punchline,
        type: data.type,
        id: data.id
      };

      this.displayJoke();
      this.jokeCount++;
      this.jokesRetrieved++;
      this.updateCounter();
      this.savePreferences();
    } catch (error) {
      this.showError(error.message);
      console.error('Error fetching joke:', error);
    }
  }

  displayJoke() {
    const container = document.getElementById('jokeContainer');

    const jokeHTML = `
      <div>
        <p class="joke-text">
          <strong>${this.currentJoke.setup}</strong><br><br>
          ${this.currentJoke.punchline}
        </p>
        <div style="text-align: center;">
          <span class="joke-type">${this.currentJoke.type.toUpperCase()}</span>
        </div>
      </div>
    `;

    container.innerHTML = jokeHTML;
  }

  showError(message) {
    const errorContainer = document.getElementById('errorContainer');
    const jokeContainer = document.getElementById('jokeContainer');

    const errorHTML = `
      <div class="error">
        <strong>Oops!</strong> Failed to load joke: ${message}
        <p style="margin-top: 10px; font-size: 0.9em;">Please check your internet connection or try again later.</p>
      </div>
    `;

    errorContainer.innerHTML = errorHTML;

    jokeContainer.innerHTML = `
      <div class="joke-text" style="color: #999;">
        Click "Get New Joke" to try again...
      </div>
    `;
  }

  copyJoke() {
    if (!this.currentJoke) {
      alert('No joke to copy!');
      return;
    }

    const jokeText = `${this.currentJoke.setup}\n\n${this.currentJoke.punchline}`;
    navigator.clipboard.writeText(jokeText).then(() => {
      const container = document.querySelector('.joke-container');
      const message = document.createElement('div');
      message.className = 'success';
      message.textContent = '✓ Joke copied to clipboard!';

      container.parentElement.insertBefore(message, container.nextSibling);

      setTimeout(() => {
        message.remove();
      }, 3000);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  }

  updateCounter() {
    const counterDiv = document.getElementById('counter');
    const countSpan = document.getElementById('jokeCount');
    const statsDiv = document.getElementById('jokesRetrieved');

    counterDiv.style.display = 'block';
    countSpan.textContent = this.jokeCount;
    statsDiv.textContent = `Total Jokes Retrieved: ${this.jokesRetrieved}`;
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;

    if (this.isDarkMode) {
      this.applyDarkMode();
    } else {
      this.removeDarkMode();
    }

    this.savePreferences();
  }

  applyDarkMode() {
    document.body.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
    document.querySelector('.container').style.background = '#0f3460';
    document.querySelector('.container').style.color = '#eee';

    // Update text colors
    document.querySelectorAll('h1, label, .joke-text, p').forEach(el => {
      el.style.color = '#eee';
    });

    document.querySelectorAll('.header p').forEach(el => {
      el.style.color = '#aaa';
    });

    // Update category select
    const select = document.getElementById('category');
    select.style.background = '#1a1a2e';
    select.style.color = '#eee';

    document.querySelector('.joke-container').style.background = 'rgba(102, 126, 234, 0.1)';
    document.querySelector('.stats').style.color = '#aaa';
    document.querySelector('.stats').style.borderTopColor = '#333';
  }

  removeDarkMode() {
    document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    document.querySelector('.container').style.background = 'white';
    document.querySelector('.container').style.color = '#333';

    document.querySelectorAll('h1, label, .joke-text, p').forEach(el => {
      el.style.color = '';
    });

    document.querySelectorAll('.header p').forEach(el => {
      el.style.color = '#666';
    });

    const select = document.getElementById('category');
    select.style.background = '';
    select.style.color = '';

    document.querySelector('.joke-container').style.background = 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)';
    document.querySelector('.stats').style.color = '#999';
    document.querySelector('.stats').style.borderTopColor = '#f0f0f0';
  }

  savePreferences() {
    const prefs = {
      isDarkMode: this.isDarkMode,
      jokeCount: this.jokeCount
    };
    localStorage.setItem('jokeGeneratorPrefs', JSON.stringify(prefs));
  }
}

// Initialize on page load
let jokeGenerator;
window.addEventListener('DOMContentLoaded', () => {
  jokeGenerator = new JokeGenerator();
});

// Global functions for HTML onclick handlers
function getJoke() {
  jokeGenerator.getJoke();
}

function copyJoke() {
  jokeGenerator.copyJoke();
}

function toggleDarkMode() {
  jokeGenerator.toggleDarkMode();
}

// Allow Enter key to get new joke
document.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    getJoke();
  }
});

// Category change handler
document.addEventListener('DOMContentLoaded', () => {
  const categorySelect = document.getElementById('category');
  categorySelect.addEventListener('change', () => {
    getJoke();
  });
});