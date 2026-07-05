//on récupèrer la valeur dans l'input
const ecran = document.getElementById('display') ;
const opération = document.getElementById('container');


//FONCTION appuyer()
      function  appuyer(caractere){
      if(ecran.value ==='0' || ecran.value==='') {
            if(['+', '-','*','/','%'].includes(caractere)) {
                  ecran.value += caractere ;
            }else {
                  ecran.value= caractere ;
            }
      }else{
            ecran.value += caractere;
      }
 }


//FONCTION clearOne()
function clearOne(){
      ecran.value = ecran.value.slice(0 ,-1);

}

//FONCTION clearAll()
 function clearAll(){
      ecran.value ="";
 }


//FONCTION calculer()
function calculer(){
      try{
              ecran.value= eval(ecran.value) ;
      }
      catch{
            ecran.value="Error";
      }
    

      
}

