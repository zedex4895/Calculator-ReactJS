import React from "react";
import style from "./Button.module.css";
import { useState } from "react";

function Calci() {
  const [input, setInput] = useState("");

  const buttons = (input) => () => {
    setInput((prev) => prev + input);
  };
  const clear = (input) => () => {
    setInput("");
  };
  const hdelete = (input) => () => {
    setInput((prev) => prev.slice(0, -1));
  };
  const results = () => {
    try {
      const result = eval(input);
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-950 p-4 ">
      {/* <div className="text-zinc-50 p-4 md:p-8 flex flex-col justify-center">
          <h1 className="text-left pl-20 w-full font-[Oswald] font-bold text-[60px] text-yellow-400">
            Calculator
          </h1>
          <p className=" text-left pb-96 pl-20 w-full font-[Oswald] ">
            This calculator performs standard arithmetic: addition (+),
            subtraction (-), multiplication (*), and division (/). It has number
            keys 0-9, a double-zero (00) key, and a decimal point (.). For
            control, it features an "AC" (All Clear) button to reset
            calculations and a "DE" (Delete) key to remove the last entry. The
            large "=" button executes the calculation. The "Error" message shown
            indicates an invalid operation, like dividing by zero,
          </p>
        </div> */}

      <div className=" flex justify-center items-center ml-10 mr-10 mt-10 mb-10 ">
        <div className="border-x-slate-700 border-x-2 border-y-2 border-l-4  border-r-4 border-t-4 border-b-4 border-spacing-2 rounded-md border-solid bg-slate-950  ">
          <div className="p-1">
            <input
              type="text"
              readOnly
              className="bg-slate-500 rounded-md h-15px w-15% p-2 mr-1 ml-1 mt-1 mb-1 text-right"
              value={input}
            />
          </div>
          <div>
            <button className={style.button} onClick={clear(" ")}>
              AC
            </button>
            <button className={style.button} onClick={hdelete("")}>
              DE
            </button>
            <button className={style.button} onClick={buttons(".")}>
              .
            </button>
            <button className={style.button} onClick={buttons("/")}>
              /
            </button>
          </div>
          <div>
            <button className={style.button} onClick={buttons("7")}>
              7
            </button>
            <button className={style.button} onClick={buttons("8")}>
              8
            </button>
            <button className={style.button} onClick={buttons("9")}>
              9
            </button>
            <button className={style.button} onClick={buttons("*")}>
              *
            </button>
          </div>
          <div>
            <button className={style.button} onClick={buttons("4")}>
              4
            </button>
            <button className={style.button} onClick={buttons("5")}>
              5
            </button>
            <button className={style.button} onClick={buttons("6")}>
              6
            </button>
            <button className={style.button} onClick={buttons("+")}>
              +
            </button>
          </div>
          <div>
            <button className={style.button} onClick={buttons("1")}>
              1
            </button>
            <button className={style.button} onClick={buttons("2")}>
              2
            </button>
            <button className={style.button} onClick={buttons("3")}>
              3
            </button>
            <button className={style.button} onClick={buttons("-")}>
              -
            </button>
          </div>
          <div>
            <button className={style.button} onClick={buttons("00")}>
              00
            </button>
            <button className={style.button} onClick={buttons("0")}>
              0
            </button>
            <button className={style.button1} onClick={results}>
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Calci;
