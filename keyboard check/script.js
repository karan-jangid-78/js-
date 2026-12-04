const insert=document.querySelector('#insert')

window.addEventListener('keydown',(e)=>{
    insert.innerHTML=`
    <div>
    <table>
    <tr>
        <th>key</th>
        <th>keycode</th>
        <th>code</th>
    </tr>

    <tr>
        <td>${e.key===" "?"Space":e.key}</td>
        <td>${e.keyCode}</td>
        <td>${e.code}</td>
    </tr>
</table>
    </div>
    `;
});
//key, keyCode, and code
//These are the properties of KeyboardEvent object 
//KeyboardEvent-->>is a type of event object provided by the browser
//target property is used almost with all events 
//e.target gives you the actual HTML element on which the event originally occurred
//e.currentTarget gives the element on which the event listener is attached