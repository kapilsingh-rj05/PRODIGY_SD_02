#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main(){

    srand(time(0));

    int num = (rand() % 100)+1;
    int guess;
    int cnt = 1;

    while(true){
        cout<<"Guess the number between 1 and 100:"<<endl;
        cin>>guess;

        if(guess==num){
            cout<<"Congratulations You won in "<<cnt<<" attempts"<<endl;
            break;
        }
        else if(guess>num){
            cout<<"Too high number"<<endl;
            cnt++;
        }
        else{
            cout<<"Too low number"<<endl;
            cnt++;
        }
    }

    return 0;
}