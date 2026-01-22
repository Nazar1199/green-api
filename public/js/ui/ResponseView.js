/**
 * Response View Component
 * Handles UI rendering of API responses
 * Single Responsibility: Response display
 */

class ResponseView {
  constructor(elementId) {
    this.element = document.getElementById(elementId);
  }

  show(content, type = 'info') {
    this.element.textContent = typeof content === 'string' 
      ? content 
      : JSON.stringify(content, null, 2);
    
    this.element.className = `response visible ${type}`;
  }

  hide() {
    this.element.className = 'response';
    this.element.textContent = '';
  }

  showError(message) {
    this.show(message, 'error');
  }

  showSuccess(data) {
    this.show(data, 'success');
  }

  showLoading() {
    this.show('Loading...', 'loading');
  }
}

export default ResponseView;
