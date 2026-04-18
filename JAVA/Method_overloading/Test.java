class P{
public void property(){
     System.out.println("Gold|Land|cash");
}
public void marry(){
System.out.println("parent method:Appallamma|Subbalaxmi");
}
}
class C extends P{
  public void marry(){
  System.out.println("Child method:Katrina");
}
}
public class Test{
    public static void main(String[]args){
    P p=new P();
      p.marry(); //"parent method:Appallamma|subbalaxmi"

    C c=new C();
      c.marry(); //"child method:Katrina"
 

    P p1=new C();
      p1.marry();//"child method:Katrina"
}
}