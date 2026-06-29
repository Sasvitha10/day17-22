export function Clock(){
    var n =0;
    // var ans;
    function Plus(){
        n+=1;
        document.getElementById("num").textContent=n
    }
    function Sub(){
        n-=1;
        document.getElementById("num").textContent=n
    }

return(
    <div>
        <h1 id="num">{n}</h1>
        <button onClick={Plus}>+</button>
        <button onClick={Sub}>-</button>
    </div>
);}


//example for call back function
