#include <iostream>
using namespace std;

int main(){
    int n, a[1001];
    cin >> n;
    
    for (int i = 0; i < n; i++)
    cin >> a[i];

    for (int i = 0; i < n; i++){
        bool seen = false;
        for (int j = 0; j < i; j++)
        if (a[j] == a[i]) {
            seen = true;
            break;
        }
        if (seen) continue;
        int lan = 0;
        for (int j = i; j < n; j++)
            if (a[j] == a[i])
            lan++;
            cout << a[i] << " " << lan << endl;
    }
    return 0;
}