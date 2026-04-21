/**
 * Minimal widget base replacing dojo/_base/declare + dijit/_WidgetBase +
 * dijit/_TemplatedMixin.  Supports the subset of the dojo/dijit widget API
 * used by Timeline.js.
 */
var Widget = {};

  /**
   * Create a widget constructor from a prototype object (the same object
   * literal you would pass to dojo/_base/declare as the third argument).
   */
  Widget.create = function (proto) {

    function Cls(props) {
      var self = this;

      // Copy non-function defaults from proto onto instance.
      for (var k in proto) {
        if (proto.hasOwnProperty(k) && typeof proto[k] !== 'function') {
          self[k] = proto[k];
        }
      }

      // Apply constructor-time props (bypass setters – DOM not ready yet).
      if (props) {
        for (var k in props) {
          if (props.hasOwnProperty(k)) {
            self[k] = props[k];
          }
        }
      }

      // Render templateString → domNode.
      if (self.templateString) {
        // Substitute ${key} and ${a.b} placeholders.
        var html = self.templateString.replace(/\$\{([^}!]+)\}/g, function (m, key) {
          var parts = key.split('.');
          var val = self;
          for (var i = 0; i < parts.length; i++) {
            if (val == null) return '';
            val = val[parts[i]];
          }
          return val != null ? val : '';
        });
        // Strip ${!...} (raw template directives – treat as empty).
        html = html.replace(/\$\{![^}]*\}/g, '');

        var wrapper = document.createElement('div');
        wrapper.innerHTML = html.trim();
        self.domNode = wrapper.firstChild;
      } else {
        self.domNode = document.createElement('div');
      }

      if (self.baseClass) {
        var existing = self.domNode.className;
        self.domNode.className = existing ? existing + ' ' + self.baseClass : self.baseClass;
      }

      // Process data-dojo-attach-point.
      var apEls = self.domNode.querySelectorAll('[data-dojo-attach-point]');
      Array.prototype.forEach.call(apEls, function (el) {
        el.getAttribute('data-dojo-attach-point').split(',').forEach(function (name) {
          self[name.trim()] = el;
        });
      });

      // Process data-dojo-attach-event (including root element).
      var aeEls = Array.prototype.slice.call(
        self.domNode.querySelectorAll('[data-dojo-attach-event]')
      );
      if (self.domNode.getAttribute && self.domNode.getAttribute('data-dojo-attach-event')) {
        aeEls.unshift(self.domNode);
      }
      aeEls.forEach(function (el) {
        el.getAttribute('data-dojo-attach-event').split(',').forEach(function (pair) {
          pair = pair.trim();
          var colon = pair.indexOf(':');
          var eventName, methodName;
          if (colon === -1) {
            eventName = methodName = pair;
          } else {
            eventName = pair.slice(0, colon).trim();
            methodName = pair.slice(colon + 1).trim();
          }
          // Strip leading 'on' (e.g. 'onclick' → 'click').
          if (eventName.slice(0, 2).toLowerCase() === 'on') {
            eventName = eventName.slice(2);
          }
          // Map legacy 'mousewheel' to standards-compliant 'wheel'.
          if (eventName === 'mousewheel') {
            eventName = 'wheel';
          }
          if (self[methodName]) {
            el.addEventListener(eventName, self[methodName].bind(self));
          }
        });
      });
    }

    // ---- Base widget API ----

    Cls.prototype.placeAt = function (node) {
      node.appendChild(this.domNode);
      return this;
    };

    /** No-op; overridden by proto if it defines startup. */
    Cls.prototype.startup = function () {};

    /** No-op; replaces dojo's this.inherited(arguments). */
    Cls.prototype.inherited = function () {};

    Cls.prototype.emit = function (type, detail) {
      var handlers = this._handlers && this._handlers[type];
      if (handlers) {
        handlers.forEach(function (h) { h(detail); });
      }
    };

    Cls.prototype.on = function (type, handler) {
      if (!this._handlers) this._handlers = {};
      if (!this._handlers[type]) this._handlers[type] = [];
      this._handlers[type].push(handler);
      return this;
    };

    Cls.prototype.set = function (name, value) {
      var setter = '_set' + name[0].toUpperCase() + name.slice(1) + 'Attr';
      if (this[setter]) {
        this[setter](value);
      } else {
        this[name] = value;
      }
      return this;
    };

    Cls.prototype.get = function (name) {
      return this[name];
    };

    // Copy proto functions onto prototype (overrides base methods where named
    // the same, e.g. startup, set, get if the widget defines custom versions).
    for (var k in proto) {
      if (proto.hasOwnProperty(k) && typeof proto[k] === 'function') {
        Cls.prototype[k] = proto[k];
      }
    }

    return Cls;
  };

export default Widget;
