import { useEffect, useRef } from "react";

export default function Select2Dropdown({
  options = [],
  placeholder = "Select",
  multiple = false,
  value = [],
  onChange,
  onBlur
}) {

  const selectRef = useRef();

  // ================= INIT SELECT2 =================

  useEffect(() => {

    const loadScripts = async () => {

      // Prevent duplicate jquery
      if (!window.$) {

        const jqueryScript = document.createElement("script");

        jqueryScript.src =
          "https://code.jquery.com/jquery-3.7.1.min.js";

        jqueryScript.async = true;

        document.body.appendChild(jqueryScript);

        await new Promise((resolve) => {
          jqueryScript.onload = resolve;
        });
      }

      // Prevent duplicate select2
      if (!window.$.fn.select2) {

        const select2Script =
          document.createElement("script");

        select2Script.src =
          "https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js";

        document.body.appendChild(select2Script);

        const select2Css =
          document.createElement("link");

        select2Css.rel = "stylesheet";

        select2Css.href =
          "https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css";

        document.head.appendChild(select2Css);

        await new Promise((resolve) => {
          select2Script.onload = resolve;
        });
      }

      const $ = window.$;

      // destroy old
      if ($(selectRef.current).data("select2")) {
        $(selectRef.current).select2("destroy");
      }

      // init new
      $(selectRef.current).select2({
        placeholder,
        multiple,
        width: "100%",
      });

      // change event
      $(selectRef.current).on("change", function () {

        const selectedValue = $(this).val();

        onChange(selectedValue);

        if (onBlur) {
          onBlur();
        }
      });

      // set initial value
      $(selectRef.current)
        .val(value)
        .trigger("change.select2");
    };

    loadScripts();

    return () => {

      if (
        window.$ &&
        window.$(selectRef.current).data("select2")
      ) {
        window
          .$(selectRef.current)
          .off("change")
          .select2("destroy");
      }
    };

  }, [options]);



  // ================= VALUE SYNC =================

  useEffect(() => {

    if (
      window.$ &&
      window.$(selectRef.current).data("select2")
    ) {

      window
        .$(selectRef.current)
        .val(value)
        .trigger("change.select2");
    }

  }, [value]);



  return (
    <select
      ref={selectRef}
      multiple={multiple}
      className="w-full"
    >

      {!multiple && (
        <option value="">
          Select Option
        </option>
      )}

      {options.map((item) => (
        <option
          key={item.value}
          value={item.value}
        >
          {item.label}
        </option>
      ))}

    </select>
  );
}