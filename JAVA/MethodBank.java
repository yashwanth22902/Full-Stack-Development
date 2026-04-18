class MethodBank{
	static int balance = 1000;
	static void deposit(int amt){	
		System.out.println("Amount deposited " +amt);
		balance = balance + amt;
	}
 
	static void withdraw(int amt){
		System.out.println("Amount withdrawn " +amt);
		balance = balance - amt;
	}
public static void main(String[] args){
	System.out.println(balance);
	deposit(300);
	System.out.println(balance);
	withdraw(500);
	System.out.println(balance);
 
}
}