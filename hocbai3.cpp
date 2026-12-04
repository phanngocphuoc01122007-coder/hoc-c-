#include <iostream>
using namespace std;

int main() {
    int tuoi;
    cout << "nhap tuoi cua ban: ";
    cin >> tuoi;

    cout << ((tuoi < 0 || tuoi > 100) ? "tuoi ko hop le":
             (tuoi >= 18)             ? "da du tuoi":
                                        "chx du tuoi") << "\n";
                                      

    return 0;
}