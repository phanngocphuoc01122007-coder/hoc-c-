// #include<iostream>
// #include<iomanip>
// using namespace std;

// int main(){
//     int a, b;
//     cout << "nhap a: ";
//     cin >> a;
//     cout << "nhap b: ";
//     cin >> b;

//     if(a < 0 || b < 0 || a > 100000 || b > 100000){
//         cout << "SO KO HOP LE";
//         return 0;
//     }
//     if(b == 0){
//         cout << 0;
//         return 0;
//     }

//     cout << a + b << " " << a - b << " " << a * b << " "
//          << fixed << setprecision(2) << (double)a / b << " " << a % b;

//     return 0;
// }
#include <iostream>
#include <vector>
#include <atomic>
#include <stdexcept>
#include <limits>

class GroupInfo {
public:
    std::atomic<int> usage{1};
    size_t ngroups;
    std::vector<int> ids;

    explicit GroupInfo(long long gidsetsize) {
        if (gidsetsize < 0) {
            throw std::invalid_argument("gidsetsize khong duoc am");
        }
        if (gidsetsize > static_cast<long long>(std::numeric_limits<int>::max())) {
            throw std::overflow_error("gidsetsize vuot qua gioi han cho phep");
        }

        ngroups = static_cast<size_t>(gidsetsize);
        ids.resize(ngroups, 0); // cap phat dung kich thuoc, khoi tao ve 0
    }

    void print() const {
        std::cout << "ngroups = " << ngroups << ", usage = " << usage.load() << std::endl;
        std::cout << "So phan tu da cap phat: " << ids.size() << std::endl;
    }
};

int main() {
    try {
        GroupInfo g1(5);
        g1.print();

        GroupInfo g2(0);
        g2.print();

        // Thu truong hop loi:
        GroupInfo g3(-1); // se nem exception
        g3.print();

    } catch (const std::exception &e) {
        std::cerr << "Loi: " << e.what() << std::endl;
    }

    return 0;
}