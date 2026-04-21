/**
 * DateTimeDropdown – native <input type="datetime-local"> replacement for
 * the previous dijit-based implementation.  Exposes only the subset of the
 * dijit widget API that Timeline.js actually uses.
 */
function DateTimeDropdown(props) {
    var self = this;

    self._onBlur = (props && props._onBlur) || function () {};

    self.domNode = document.createElement('input');
    self.domNode.type = 'datetime-local';
    self.domNode.step = '1'; // allow seconds

    if (props && props.style) {
      self.domNode.setAttribute('style', props.style);
    }

    self.domNode.addEventListener('blur', function () {
      self._onBlur();
    });
  }

  /** Append domNode to node. */
  DateTimeDropdown.prototype.placeAt = function (node) {
    node.appendChild(this.domNode);
    return this;
  };

  /**
   * Supported names: 'value' (Date → input value string).
   */
  DateTimeDropdown.prototype.set = function (name, value) {
    if (name === 'value') {
      if (value instanceof Date) {
        // Format to YYYY-MM-DDTHH:MM:SS (local-time input expects this).
        var iso = value.toISOString().slice(0, 19);
        this.domNode.value = iso;
      }
    }
    return this;
  };

  /**
   * Supported names: 'value' → returns Date or null.
   */
  DateTimeDropdown.prototype.get = function (name) {
    if (name === 'value') {
      var val = this.domNode.value;
      if (!val) return null;
      return new Date(val);
    }
    return this[name];
  };

  DateTimeDropdown.prototype.focus = function () {
    this.domNode.focus();
  };

export default DateTimeDropdown;
